![AGI for 3D CT Report Generation — A Living Benchmark](benchmark/assets/benchmark.svg)

<p align="center"><strong>English</strong> · <a href="benchmark/README.zh-CN.md">简体中文</a></p>

> [!NOTE]
> GPT-6.3 Astra independently reviewed 200 3D chest CT scans and generated 400 reports, one per scan and prompt. With either prompt, the median time per report was under three minutes. We’ll compare GPT with leading specialist models on the same scans.

## Results

[![Simple vs structured: CE-F1 58.49 vs 56.16; GREEN 23.96 vs 24.44; CT-FineBench 35.35 vs 35.01; CRIMSON 12.18 vs 7.68; BLEU-1 24.53 vs 34.01; median time 144 vs 177 seconds per report.](benchmark/assets/timeline-en.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

In December 2026, we tested GPT-6.3 Astra on 200 chest CT scans from CT-RATE. The [simple prompt](benchmark/protocol/prompt.txt) asked GPT to describe its findings and summarize its conclusions. The [structured prompt](benchmark/protocol/p2-chest-v2.txt) added ten anatomical sections, guidance on reporting uncertainty and three example reports. CT-FineBench and CRIMSON each cover 189 scans, with 178 in common.

[Explore interactive results ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/) · [Case study: Measuring a pulmonary nodule ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/case-study.html)

<details>
<summary>Report quality</summary>

<table>
  <thead>
    <tr><th colspan="2" align="left">Model</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">Group</th><th align="left">Metric</th><th>Simple prompt</th><th>Structured prompt</th></tr>
  </thead>
  <tbody>
    <tr><td>Extractor-Based Matching</td><td>CE-F1</td><td align="right">58.49</td><td align="right">56.16</td></tr>
    <tr><td></td><td>CRG</td><td align="right">47.53</td><td align="right">46.75</td></tr>
    <tr><td></td><td>Label precision</td><td align="right">70.08</td><td align="right">64.69</td></tr>
    <tr><td></td><td>Label recall</td><td align="right">54.89</td><td align="right">56.27</td></tr>
    <tr><td></td><td>F1RadGraph (partial)</td><td align="right">10.43</td><td align="right">10.97</td></tr>
    <tr><td></td><td>RaTEScore</td><td align="right">57.50</td><td align="right">59.92</td></tr>
    <tr><td>LLM-as-Judge</td><td>GREEN</td><td align="right">23.96</td><td align="right">24.44</td></tr>
    <tr><td></td><td>CRIMSON (189 paired scans)</td><td align="right">12.18</td><td align="right">7.68</td></tr>
    <tr><td></td><td>CT-FineBench (189 scans)</td><td align="right">35.35</td><td align="right">35.01</td></tr>
    <tr><td>Text Similarity</td><td>BLEU-1</td><td align="right">24.53</td><td align="right">34.01</td></tr>
    <tr><td></td><td>BLEU-2</td><td align="right">11.84</td><td align="right">16.53</td></tr>
    <tr><td></td><td>BLEU-3</td><td align="right">5.16</td><td align="right">7.33</td></tr>
    <tr><td></td><td>BLEU-4</td><td align="right">2.28</td><td align="right">3.36</td></tr>
    <tr><td></td><td>METEOR</td><td align="right">13.89</td><td align="right">17.61</td></tr>
    <tr><td></td><td>ROUGE-L</td><td align="right">12.78</td><td align="right">13.61</td></tr>
    <tr><td></td><td>CIDEr</td><td align="right">0.23</td><td align="right">0.72</td></tr>
    <tr><td></td><td>BERTScore F1</td><td align="right">83.54</td><td align="right">83.65</td></tr>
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
    <tr><td>Median per report</td><td>Time</td><td align="right">144 s</td><td align="right">177 s</td></tr>
    <tr><td></td><td>Image attachments</td><td align="right">16</td><td align="right">22</td></tr>
    <tr><td></td><td>Tool calls</td><td align="right">25</td><td align="right">33</td></tr>
    <tr><td>Total calls across 200 reports</td><td><code>read</code></td><td align="right">3,219</td><td align="right">4,453</td></tr>
    <tr><td></td><td><code>shell</code></td><td align="right">1,478</td><td align="right">1,920</td></tr>
    <tr><td></td><td><code>patch</code></td><td align="right">465</td><td align="right">414</td></tr>
    <tr><td></td><td>All tools</td><td align="right">5,162</td><td align="right">6,787</td></tr>
  </tbody>
</table>

GPT used `read` to inspect images and files, `shell` to process CT volumes and render views, and `patch` to create or edit scripts, reports and audit files.

</details>

<details>
<summary>Agent behavior</summary>

How often did GPT-6.3 Astra use each approach? Each column counts sessions out of 200. A session can appear in several rows.

| Activity | Simple prompt | Structured prompt |
|:---|---:|---:|
| Viewed axial images | 200 | 200 |
| Viewed coronal images | 175 | 195 |
| Viewed sagittal images | 190 | 200 |
| Viewed curved or oblique reconstructions | 2 | 6 |
| Rendered more views between image reads | 200 | 200 |
| Analyzed voxel values or geometry in a region of interest | 124 | 159 |
| Reported a size in mm or cm | 116 | 122 |
| Printed a physical dimension computed from pixels | 18 | 28 |

We matched image reads to the agent’s view logs and inspected commands and outputs. A computed dimension may describe a different structure from the one reported. These counts do not establish measurement accuracy.

</details>

<details>
<summary>Evaluation protocol</summary>

We selected 200 patients from [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE): 80 at random and 120 to cover less common findings. For each scan and prompt, GPT chose its own views in a [fresh session](benchmark/protocol/pilot-run.md#session-instructions) without access to the reference report.

- **CE-F1 and [CRG](https://arxiv.org/abs/2505.17167):** [RadBERT](https://doi.org/10.1148/ryai.210258) read 510-token windows with 64-token overlap. A label counted as positive if any window scored at least 0.5.
- **[GREEN](https://aclanthology.org/2024.findings-emnlp.21/):** We kept full reports and raised the output limit from 1,024 to 2,048 tokens within a 4,096-token context. We reran failed judgments.
- **[CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) and [CRIMSON](https://arxiv.org/abs/2603.06183):** We scored 189 scans with published questions and 189 with valid paired judgments, respectively. GPT-6.3 Astra judged both and may favor its own reports.

Scores measure reference agreement, not diagnostic accuracy. Structured results remain provisional pending radiologist review of the translated examples.

</details>
