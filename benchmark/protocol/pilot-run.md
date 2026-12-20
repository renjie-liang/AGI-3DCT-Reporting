# Session instructions

Start a fresh session for each examination and prompt. Substitute an opaque local path into the
[simple](prompt.txt) or [structured](p2-chest-v2.txt) template. The three structured examples
are private CT-RATE training reports; the public template retains placeholders.
Append the following controls after a blank line:

> Session controls (not part of report): Use only the supplied volume, standard local software and your own scratch files inside the volume's directory. Do not inspect the project, other cases, external sources or reports. Save the report verbatim to report.md in that directory. Separately save audit.json with actual tools used, filenames of rendered images you received visually, slice indices/ranges, planes and windows displayed, limitations and any failures. Return the report and a brief separate audit summary.

Each attempt was limited to 600 seconds, 80 tool calls and 48 returned image attachments.

## Reconstruct the CT-RATE subset

From `benchmark/code` in a private workspace, install pandas 2.2.2, SciPy 1.11.4,
NumPy 1.26 and `huggingface_hub`. Obtain CT-RATE access and authenticate with Hugging Face.
Run `python select_ctrate.py --download` and then `python select_subset.py`.
The second command verifies the frozen hybrid cohort before writing the 500 rows
to `results/validation_hybrid/subset.csv`. Keep `data/` and `results/` private.

## Scoring details

We compared predictions against the same English reports and 18 automated CT-RATE labels.
CE-F1 weights each label by its positive case count. CRG uses pooled error counts.
BERTScore used 510-token chunks and RaTEScore used complete entities.
We averaged CT-FineBench answers within reports, then weighted reports equally.
CT-FineBench covered 469 scans with 11,856 questions per prompt.
CRIMSON yielded 491 valid simple and 488 valid structured scores. Twenty-one judgments
failed validation after three attempts. We compared only the 483 complete pairs.
The two metrics share 452 scans. The CE-F1 interval uses 2,000 paired bootstrap
replicates stratified by sampling arm (200 random, 300 enriched; seed 2026).
Time measures elapsed seconds from dispatch to completion. Some sessions in the
first 100 scans ran concurrently. Subsequent sessions ran sequentially.
OpenCode changed from 2.5.1 to 2.6.4 for the last 169 reports, with a change
of account. This may affect timing. The behavior audit covers the first 200 scans.
Session-level activities can overlap, including rendering
and numerical analysis in the same command.
Each attachment may contain multiple slices. The original translated examples may contain
translation artifacts.

## GREEN

Apply [the evaluation patch](../code/cheapct-green.patch) to
[CheapCT](https://github.com/renjie-liang/CheapCT/tree/ed337d06e8fc0361ea1602cfbf98fab862620a83).
We removed the 300-word cap per report. The first pass yielded 428 complete pairs.
We retried 65 invalid stop responses with a 64-token minimum and 13 length-limit
failures with a repetition penalty of 1.05. The two remaining failures received
a third attempt with a repetition penalty of 1.10. The scores cover all 500 pairs.
