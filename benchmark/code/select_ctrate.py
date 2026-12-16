"""Explore CT-RATE cohorts using only predicted labels."""
import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
import pandas as pd
import scipy
from scipy import sparse
from scipy.optimize import Bounds, LinearConstraint, milp

REVISION = "7d13bc33e987314ed0fbf285ae324fbcab6c99b3"
LABEL_DIR = Path("dataset/multi_abnormality_labels")
N = 500
SEED = 2026


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def load(split, download):
    filename = LABEL_DIR / f"{split}_predicted_labels.csv"
    path = Path("data") / filename
    if download:
        from huggingface_hub import hf_hub_download

        hf_hub_download("ibrahimhamamci/CT-RATE", str(filename), repo_type="dataset",
                        revision=REVISION, local_dir="data")
    df = pd.read_csv(path)
    df.columns = df.columns.str.strip()
    labels = [col for col in df if col != "VolumeName"]
    if len(labels) != 18 or not df[labels].isin([0, 1]).all().all():
        raise ValueError(f"Expected VolumeName and 18 complete binary labels in {path}")
    ids = df.VolumeName.str.extract(
        rf"^(?P<scan>(?P<patient>{split}_\d+)_[^_]+)_(?P<recon>\d+)(?:\.nii(?:\.gz)?)?$"
    )
    if ids.isna().any().any():
        raise ValueError(f"Unexpected volume names in {path}")
    df = df.join(ids)
    if (df.groupby("scan")[labels].nunique() > 1).any().any():
        raise ValueError(f"Conflicting reconstruction labels in {path}")
    df["recon"] = df.recon.astype(int)
    scans = df.sort_values(["scan", "recon"]).drop_duplicates("scan")
    return scans, labels, digest(path)


def optimize(y, patients, fixed):
    # Binary scan indicators followed by continuous absolute deviations.
    n, k = y.shape
    codes, unique = pd.factorize(patients)
    membership = sparse.csr_matrix((np.ones(n), (codes, np.arange(n))),
                                   shape=(len(unique), n))
    matrix = sparse.bmat([
        [membership, None],
        [sparse.csr_matrix(np.ones((1, n))), None],
        [sparse.csr_matrix(y.T), -sparse.eye(k)],
        [sparse.csr_matrix(-y.T), -sparse.eye(k)],
    ], format="csc")
    lo = np.full(matrix.shape[0], -np.inf)
    lo[len(unique)] = N
    hi = np.r_[np.ones(len(unique)), N, np.full(k, N/2), np.full(k, -N/2)]
    lower = np.zeros(n + k)
    lower[fixed] = 1
    result = milp(np.r_[np.zeros(n), np.ones(k)],
                  integrality=np.r_[np.ones(n), np.zeros(k)],
                  bounds=Bounds(lower, np.r_[np.ones(n), np.full(k, N/2)]),
                  constraints=LinearConstraint(matrix, lo, hi),
                  options={"time_limit": 120, "mip_rel_gap": 0})
    if result.x is None:
        raise RuntimeError(result.message)
    idx = np.flatnonzero(result.x[:n] > 0.5)
    if len(idx) != N or patients.iloc[idx].nunique() != N:
        raise RuntimeError("Invalid solver selection")
    return idx, result


def explore(df, labels, name, hashes, reserve=0):
    df = df.sample(frac=1, random_state=SEED).reset_index(drop=True)
    y = df[labels].to_numpy(dtype=int)
    random = df.drop_duplicates("patient").sample(N, random_state=SEED).index
    idx, result = optimize(y, df.patient, random[:reserve])
    groups = df.groupby("patient")[labels]
    pos = groups.max().sum()
    neg = (1 - groups.min()).sum()
    selected = y[idx].sum(axis=0)
    table = pd.DataFrame({
        "eligible_positive": pos, "eligible_negative": neg,
        "min_positive": (N - neg).clip(lower=0), "max_positive": pos.clip(upper=N),
        "random_positive": y[random].sum(axis=0),
        "positive": selected, "negative": N - selected,
        "absolute_gap": abs(selected - N//2),
    })
    out = Path("results") / name
    out.mkdir(parents=True, exist_ok=True)
    manifest = out / "candidate.csv"
    cohort = df.iloc[idx][["patient", "scan", "VolumeName"]].copy()
    if reserve:
        cohort["random_arm"] = cohort.index.isin(random[:reserve])
    cohort.sort_values("patient").to_csv(manifest, index=False)
    table.to_csv(out / "balance.csv", index_label="label")
    summary = dict(inputs=hashes, seed=SEED, scipy=scipy.__version__, pandas=pd.__version__,
                   scans=len(df), patients=df.patient.nunique(), solver=result.message,
                   mip_gap=result.mip_gap, manifest_sha256=digest(manifest))
    for key, rows in [("random", random), ("optimized", idx)]:
        counts = y[rows].sum(axis=1)
        summary[key] = dict(mean_findings=float(counts.mean()), zero_labels=int((counts == 0).sum()),
                            total_gap=int(abs(y[rows].sum(axis=0) - N//2).sum()),
                            training_cases=int(df.iloc[rows].patient.str.startswith("train_").sum()))
    (out / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    print(name, summary, table.to_string(), sep="\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--download", action="store_true", help="Fetch label CSVs only")
    parser.add_argument("--compare", action="store_true", help="Also analyze train + validation")
    args = parser.parse_args()
    valid, labels, vhash = load("valid", args.download)
    explore(valid, labels, "validation", {"valid": vhash})
    explore(valid, labels, "validation_hybrid", {"valid": vhash}, reserve=200)
    if args.compare:
        train, columns, thash = load("train", args.download)
        if set(columns) != set(labels):
            raise ValueError("Label schemas differ")
        explore(pd.concat([valid, train]), labels, "pooled", {"valid": vhash, "train": thash})
