"""Reconstruct the 200-examination subset from the pinned CT-RATE hybrid cohort."""
import hashlib
from pathlib import Path

import pandas as pd


def subset(path):
    if hashlib.sha256(path.read_bytes()).hexdigest() != "b83c808b71700722f46301d789c05dca2edea31d2c02d642055d761f41d0569d":
        raise ValueError("Unexpected cohort. Check CT-RATE revision and solver versions.")
    cohort = pd.read_csv(path)
    cohort["rank"] = cohort.patient.map(
        lambda p: hashlib.sha256(f"CT-RATE:2026:formal:01:{p}".encode()).hexdigest()
    )
    ordered = cohort.sort_values("rank")
    batches = []
    for i in range(10):
        random = ordered[ordered.random_arm].iloc[8*i:8*(i+1)]
        enriched = ordered[~ordered.random_arm].iloc[12*i:12*(i+1)]
        batches.append(pd.concat([random, enriched]).sort_values("rank"))
    return pd.concat(batches, ignore_index=True).drop(columns="rank")


if __name__ == "__main__":
    path = Path("results/validation_hybrid/candidate.csv")
    subset(path).to_csv(path.with_name("subset.csv"), index=False)
