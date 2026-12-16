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
The second command verifies the frozen hybrid cohort before writing the 200 rows
to `results/validation_hybrid/subset.csv`. Keep `data/` and `results/` private.

## Scoring details

We compared predictions against the same English reports and 18 automated CT-RATE labels.
CE-F1 weights each label by its positive case count. CRG uses pooled error counts.
BERTScore used 510-token chunks and RaTEScore used complete entities.
We averaged CT-FineBench answers within reports, then weighted reports equally.
CT-FineBench covered 189 scans with 4,784 questions per prompt.
CRIMSON yielded 193 valid simple and 193 valid structured scores. Fourteen judgments
failed validation after three attempts. We compared only the 189 complete pairs.
The two metrics share 178 scans. The CE-F1 interval uses 2,000 paired bootstrap
replicates stratified by collection batch and sampling arm.
Some sessions in the first half ran concurrently; the rest ran sequentially.
This may affect timing. Session-level activities can overlap, including rendering
and numerical analysis in the same command.
Each attachment may contain multiple slices. The original translated examples may contain
translation artifacts.

## GREEN

Apply [the evaluation patch](../code/cheapct-green.patch) to
[CheapCT](https://github.com/renjie-liang/CheapCT/tree/ed337d06e8fc0361ea1602cfbf98fab862620a83).
We removed the 300-word cap per report. The first pass yielded 172 complete pairs.
We retried 26 early stops with a 64-token minimum and seven length-limit failures
with a repetition penalty of 1.05. The reported scores cover all 200 pairs.
