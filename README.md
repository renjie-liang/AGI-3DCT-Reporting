![AGI for 3D CT Report Generation — A Living Benchmark](benchmark/assets/benchmark.svg)

<p align="center"><strong>English</strong> · <a href="benchmark/README.zh-CN.md">简体中文</a></p>

> [!NOTE]
> GPT-6.3 Astra independently reviewed 100 3D chest CT scans and wrote a radiology report for each scan. With either prompt, the median time per report was under three minutes. We’ll compare GPT with leading specialist models on the same scans.

## Results

[![Simple vs structured: CE-F1 57.04 vs 55.57; GREEN 23.36 vs 24.07; CT-FineBench 35.69 vs 35.57; CRIMSON 9.23 vs 6.65; BLEU-1 25.11 vs 34.46; median time 145 vs 179 seconds per report.](benchmark/assets/timeline-en.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

In December 2026, we tested GPT-6.3 Astra on 100 chest CT scans from CT-RATE. The [simple prompt](benchmark/protocol/prompt.txt) asked GPT to describe its findings and summarize its conclusions. The [structured prompt](benchmark/protocol/p2-chest-v2.txt) added ten anatomical sections, guidance on reporting uncertainty and three example reports. CT-FineBench covers 95 scans.

[Explore interactive results ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

<details>
<summary>Report quality</summary>

<table>
  <thead>
    <tr><th colspan="2" align="left">Model</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">Group</th><th align="left">Metric</th><th>Simple prompt</th><th>Structured prompt</th></tr>
  </thead>
  <tbody>
    <tr><td>Extractor-Based Matching</td><td>CE-F1</td><td align="right">57.04</td><td align="right">55.57</td></tr>
    <tr><td></td><td>CRG</td><td align="right">46.69</td><td align="right">46.39</td></tr>
    <tr><td></td><td>Label precision</td><td align="right">68.05</td><td align="right">63.08</td></tr>
    <tr><td></td><td>Label recall</td><td align="right">54.01%</td><td align="right">56.75%</td></tr>
    <tr><td></td><td>F1RadGraph (partial)</td><td align="right">10.65</td><td align="right">10.79</td></tr>
    <tr><td></td><td>RaTEScore</td><td align="right">56.88</td><td align="right">59.52</td></tr>
    <tr><td>LLM-as-Judge</td><td>GREEN</td><td align="right">23.36</td><td align="right">24.07</td></tr>
    <tr><td></td><td>CRIMSON (93 paired scans)</td><td align="right">9.23</td><td align="right">6.65</td></tr>
    <tr><td></td><td>CT-FineBench (95 scans)</td><td align="right">35.69</td><td align="right">35.57</td></tr>
    <tr><td>Text Similarity</td><td>BLEU-1</td><td align="right">25.11</td><td align="right">34.46</td></tr>
    <tr><td></td><td>BLEU-2</td><td align="right">12.19</td><td align="right">16.95</td></tr>
    <tr><td></td><td>BLEU-3</td><td align="right">5.31</td><td align="right">7.55</td></tr>
    <tr><td></td><td>BLEU-4</td><td align="right">2.40</td><td align="right">3.45</td></tr>
    <tr><td></td><td>METEOR</td><td align="right">13.99</td><td align="right">17.80</td></tr>
    <tr><td></td><td>ROUGE-L</td><td align="right">12.78</td><td align="right">13.66</td></tr>
    <tr><td></td><td>CIDEr</td><td align="right">0.44</td><td align="right">1.00</td></tr>
    <tr><td></td><td>BERTScore F1</td><td align="right">83.53</td><td align="right">83.61</td></tr>
  </tbody>
</table>

</details>

<details>
<summary>Computational efficiency</summary>

<table>
  <thead>
    <tr><th colspan="2" align="left">Model</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">Group</th><th align="left">Metric</th><th>Simple prompt</th><th>Structured prompt</th></tr>
  </thead>
  <tbody>
    <tr><td>Median per report</td><td>Time</td><td align="right">145 s</td><td align="right">179 s</td></tr>
    <tr><td></td><td>Image attachments</td><td align="right">16</td><td align="right">21.5</td></tr>
    <tr><td></td><td>Tool calls</td><td align="right">26</td><td align="right">33</td></tr>
    <tr><td>Calls per 100 reports</td><td><code>read</code></td><td align="right">1,653</td><td align="right">2,224</td></tr>
    <tr><td></td><td><code>shell</code></td><td align="right">761</td><td align="right">981</td></tr>
    <tr><td></td><td><code>patch</code></td><td align="right">231</td><td align="right">191</td></tr>
    <tr><td></td><td>All tools</td><td align="right">2,645</td><td align="right">3,396</td></tr>
  </tbody>
</table>

GPT used `read` to inspect images and files, `shell` to process CT volumes and render views, and `patch` to create or edit scripts, reports and audit files.

</details>

<details>
<summary>Evaluation protocol</summary>

#### 1. Overview

We selected one chest CT scan per patient from [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE): 40 at random and 60 to improve coverage of less common findings. We ran both prompts on each scan, producing 200 reports. Following our [session instructions](benchmark/protocol/pilot-run.md#session-instructions), GPT started each report in a fresh session and used Python and an image viewer to choose slices, planes and display settings. It had no access to the patient’s reference report.

We compared both prompts against the same English reference reports and dataset labels. These scores measure agreement with those sources. Clinical accuracy requires independent review of the scans. Some sessions ran concurrently, which may affect timing. One image attachment can contain many slices.

#### 2. Metric-specific settings

- Windowed CE-F1 and CRG. To include findings beyond [RadBERT](https://doi.org/10.1148/ryai.210258)’s first 512 tokens, we split Findings and Impression together into windows of 510 content tokens plus two special tokens, with a 64-token overlap. For each of CT-RATE’s 18 labels, a probability of at least 0.5 in any window counted as positive for the report. We compared these predictions with CT-RATE’s automated labels. We weighted each label’s F1 by its positive case count and calculated [CRG](https://arxiv.org/abs/2505.17167) from pooled error counts.
- Full-report [GREEN](https://aclanthology.org/2024.findings-emnlp.21/). We removed the 300-word limit per report and raised the [CheapCT](https://github.com/renjie-liang/CheapCT/tree/ed337d06e8fc0361ea1602cfbf98fab862620a83) generation limit from 1,024 to 2,048 new tokens, subject to the model’s 4,096-token context. We kept both reports intact. The first pass yielded 82 complete pairs. We retried 17 early stops with a 64-token minimum and four length-limit failures with a repetition penalty of 1.05. The displayed scores include all 100 pairs.
- Other metrics. BERTScore used 510-token chunks for long inputs; RaTEScore used complete entities. [CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) had questions for 95 scans. We averaged answers within each report, then weighted reports equally. CT-FineBench and CRIMSON use GPT-6.3 Astra as judge, which may favor its own reports.

- CRIMSON. The judge returned valid matches for 96 simple and 95 structured reports. Nine judgments reused predicted finding IDs on all three attempts. We left these scores missing and compared the 93 scans with valid scores for both prompts.

We estimated 95% intervals for the paired differences by resampling patients within each sampling group 2,000 times.

| Metric | Simple | Structured | Difference in points (structured − simple, 95% interval) |
|:---|---:|---:|---:|
| CE-F1 | 57.04 | 55.57 | −1.47 (−4.39 to +1.51) |
| CRG | 46.69 | 46.39 | −0.30 (−1.74 to +1.07) |

We preserved CT-RATE’s translated English examples for reproducibility. Some wording reflects translation artifacts. Structured prompt results are provisional pending radiologist review of these examples.

</details>
