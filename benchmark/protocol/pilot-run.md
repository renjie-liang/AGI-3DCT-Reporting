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
The second command verifies the frozen hybrid cohort before writing the 100 rows
to `results/validation_hybrid/subset.csv`. Keep `data/` and `results/` private.

## GREEN

Apply [the evaluation patch](../code/cheapct-green.patch) to
[CheapCT](https://github.com/renjie-liang/CheapCT/tree/ed337d06e8fc0361ea1602cfbf98fab862620a83).
See the [evaluation protocol](../../README.md#results) for retry settings.
