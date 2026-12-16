![AGI for 3D CT Report Generation — A Living Benchmark](benchmark/assets/benchmark.svg)

<p align="center"><strong>English</strong> · <a href="benchmark/README.zh-CN.md">简体中文</a></p>

> [!NOTE]
> GPT-6.3 Astra independently reviewed 100 3D chest CT scans and wrote a radiology report for each scan. With either prompt, the median time per report was under three minutes. We’ll compare GPT with leading specialist models on the same scans.

## Results

[![Simple vs structured: CE-F1 57.04 vs 55.57; GREEN 23.36 vs 24.07; CT-FineBench 35.69 vs 35.57; CRIMSON 9.23 vs 6.65; BLEU-1 25.11 vs 34.46; median time 145 vs 179 seconds per report.](benchmark/assets/timeline-en.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

In December 2026, we tested GPT-6.3 Astra on 100 chest CT scans from CT-RATE. The [simple prompt](benchmark/protocol/prompt.txt) asked GPT to describe its findings and summarize its conclusions. The [structured prompt](benchmark/protocol/p2-chest-v2.txt) added ten anatomical sections, guidance on reporting uncertainty and three example reports. CT-FineBench covers 95 scans.

[Explore interactive results ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/) · [Case study: Measuring a pulmonary nodule ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/case-study.html)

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
    <tr><td></td><td>Label recall</td><td align="right">54.01</td><td align="right">56.75</td></tr>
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
<summary>Agent behavior</summary>

How often did GPT-6.3 Astra use each approach? Each column counts sessions out of 100. A session can appear in several rows.

| Activity | Simple prompt | Structured prompt |
|:---|---:|---:|
| Viewed axial images | 100 | 100 |
| Viewed coronal images | 87 | 98 |
| Viewed sagittal images | 94 | 100 |
| Viewed curved or oblique reconstructions | 2 | 4 |
| Rendered more views between image reads | 98 | 98 |
| Analyzed voxel values or geometry in a region of interest | 67 | 81 |
| Reported a size in mm or cm | 63 | 63 |
| Printed a physical dimension computed from pixels | 9 | 15 |

We matched image reads to the agent’s view logs and inspected commands and outputs. A computed dimension may describe a different structure from the one reported. These counts do not establish measurement accuracy.

</details>

<details>
<summary>Evaluation protocol</summary>

We selected 100 patients from [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE): 40 at random and 60 to cover less common findings. For each scan and prompt, GPT chose its own views in a [fresh session](benchmark/protocol/pilot-run.md#session-instructions) without access to the reference report.

- **CE-F1 and [CRG](https://arxiv.org/abs/2505.17167):** [RadBERT](https://doi.org/10.1148/ryai.210258) read 510-token windows with 64-token overlap. A label counted as positive if any window scored at least 0.5.
- **[GREEN](https://aclanthology.org/2024.findings-emnlp.21/):** We kept full reports and raised the output limit from 1,024 to 2,048 tokens within a 4,096-token context. We reran failed judgments.
- **[CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) and [CRIMSON](https://arxiv.org/abs/2603.06183):** We scored 95 scans with published questions and 93 with valid paired judgments, respectively. GPT-6.3 Astra judged both and may favor its own reports.

Scores measure reference agreement, not diagnostic accuracy. Structured results remain provisional pending radiologist review of the translated examples.

</details>
