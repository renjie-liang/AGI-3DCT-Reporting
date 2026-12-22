![AGI for 3D CT Report Generation — A Living Benchmark](benchmark/assets/benchmark.svg)

<p align="center"><strong>English</strong> · <a href="benchmark/README.zh-CN.md">简体中文</a></p>

> [!NOTE]
> **1,200 chest CT reports:** GPT-6.3 Astra reviewed 500 CT-RATE scans and Claude Fable 5.2 reviewed the first 100. Each agent chose its own views and wrote one report per prompt in a fresh session.

## Results

[![CT-RATE: GPT-6.3 Astra (500 scans) and Claude Fable 5.2 (100 scans). Circles show Simple prompt results and diamonds show Structured prompt results.](benchmark/assets/timeline-en.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

GPT covers 500 scans and Claude the first 100. GREEN\* uses 90 shared scans with adjusted decoding. Expand **Report quality** for a comparison on the same scans.

[Explore interactive results ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/) · [Case study: Measuring a pulmonary nodule ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/case-study.html)

<details>
<summary>Report quality</summary>

### GPT and Claude on the same 100 scans

**The ranking depends on the metric.** With both prompts, Claude scored higher on CT-FineBench questions, while GPT scored higher on CRIMSON. Claude had higher label recall and lower precision. The paired 95% confidence intervals for the CE-F1 differences included zero.

| Metric | GPT · Simple | Claude · Simple | GPT · Structured | Claude · Structured |
|:--|--:|--:|--:|--:|
| CE-F1 | 57.04 | 56.59 | 55.57 | 56.90 |
| CRG | 46.69 | 45.02 | 46.39 | 44.61 |
| Label precision (micro) | 68.05 | 53.68 | 63.08 | 53.42 |
| Label recall (micro) | 54.01 | 62.59 | 56.75 | 61.31 |
| CT-FineBench (95 scans) | 35.69 | **43.70** | 35.57 | **40.11** |
| CRIMSON (92 scans) | **9.92** | −27.28 | **6.68** | −30.58 |
| F1RadGraph (partial) | 10.65 | 11.01 | 10.79 | 10.79 |
| RaTEScore | 56.88 | 58.69 | 59.52 | 59.46 |
| BLEU-4 | 2.40 | 2.59 | 3.45 | 3.64 |
| ROUGE-L | 12.78 | 14.45 | 13.66 | 15.37 |
| METEOR | 13.99 | 23.08 | 17.80 | 25.51 |
| BERTScore F1 | 83.53 | 83.70 | 83.61 | 84.26 |

The first 100 scans include 40 randomly sampled patients and 60 selected to improve coverage of less common findings. Each metric uses the same scans across all four columns. Quality scores are multiplied by 100. GPT-6.3 Astra judged CT-FineBench and CRIMSON with model identities hidden and may favor its own reports. A finding absent from a reference report may still be visible on CT. Clinical accuracy requires image-based review.

For CE-F1, Claude minus GPT was −0.45 points with the Simple prompt (95% CI −4.05 to +3.51) and +1.32 with the Structured prompt (−2.09 to +5.34). We resampled patients within each sampling group 2,000 times. Timing covers accepted attempts only. Session concurrency and CLI versions varied. One Claude report required an additional authorized attempt after a CLI timeout.

**GREEN (exploratory, 90 scans).** Some judgments claimed the reference was missing despite receiving both reports. We rescored all 400 reports with a fixed opening (“The reference report”) and a repetition penalty of 1.05. Eleven outputs reached the length limit. On scans with four valid scores, GPT and Claude scored 22.71 and 38.06 with the Simple prompt, and 35.37 and 40.26 with the Structured prompt. Explanations remained formulaic. The 500-scan results below use the original decoding protocol and are not directly comparable.

### GPT-6.3 Astra on all 500 CT-RATE scans

In December 2026, we tested GPT-6.3 Astra on 500 chest CT scans from CT-RATE. The [simple prompt](benchmark/protocol/prompt.txt) asked GPT to describe its findings and summarize its conclusions. The [structured prompt](benchmark/protocol/p2-chest-v2.txt) added ten anatomical sections, guidance on reporting uncertainty and three example reports. CT-FineBench and CRIMSON cover 469 and 483 scans respectively, with 452 in common.

<table>
  <thead>
    <tr><th colspan="2" align="left">Model</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">Group</th><th align="left">Metric</th><th>Simple prompt</th><th>Structured prompt</th></tr>
  </thead>
  <tbody>
    <tr><td>Extractor-Based Matching</td><td>CE-F1</td><td align="right">59.59</td><td align="right">58.42</td></tr>
    <tr><td></td><td>CRG</td><td align="right">48.18</td><td align="right">47.92</td></tr>
    <tr><td></td><td>Label precision</td><td align="right">71.17</td><td align="right">66.33</td></tr>
    <tr><td></td><td>Label recall</td><td align="right">55.98</td><td align="right">58.42</td></tr>
    <tr><td></td><td>F1RadGraph (partial)</td><td align="right">10.29</td><td align="right">10.94</td></tr>
    <tr><td></td><td>RaTEScore</td><td align="right">57.27</td><td align="right">59.77</td></tr>
    <tr><td>LLM-as-Judge</td><td>GREEN</td><td align="right">23.99</td><td align="right">25.71</td></tr>
    <tr><td></td><td>CRIMSON (483 paired scans)</td><td align="right">8.31</td><td align="right">3.35</td></tr>
    <tr><td></td><td>CT-FineBench (469 scans)</td><td align="right">36.29</td><td align="right">36.82</td></tr>
    <tr><td>Text Similarity</td><td>BLEU-1</td><td align="right">25.17</td><td align="right">34.44</td></tr>
    <tr><td></td><td>BLEU-2</td><td align="right">12.22</td><td align="right">16.82</td></tr>
    <tr><td></td><td>BLEU-3</td><td align="right">5.40</td><td align="right">7.48</td></tr>
    <tr><td></td><td>BLEU-4</td><td align="right">2.44</td><td align="right">3.50</td></tr>
    <tr><td></td><td>METEOR</td><td align="right">14.17</td><td align="right">17.66</td></tr>
    <tr><td></td><td>ROUGE-L</td><td align="right">12.85</td><td align="right">13.63</td></tr>
    <tr><td></td><td>CIDEr</td><td align="right">0.21</td><td align="right">0.71</td></tr>
    <tr><td></td><td>BERTScore F1</td><td align="right">83.57</td><td align="right">83.64</td></tr>
  </tbody>
</table>

</details>

<details>
<summary>Computational efficiency and agent behavior</summary>

### Median per accepted report · First 100 scans

| Metric | GPT · Simple | Claude · Simple | GPT · Structured | Claude · Structured |
|:--|--:|--:|--:|--:|
| Time | 145 s | 172 s | 179 s | 184 s |
| Image attachments | 16 | 23 | 21.5 | 25 |
| Tool calls | 26 | 37 | 33 | 40 |

### GPT-6.3 Astra · 500 scans

<table>
  <thead>
    <tr><th colspan="2" align="left">Model</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">Group</th><th align="left">Metric</th><th>Simple prompt</th><th>Structured prompt</th></tr>
  </thead>
  <tbody>
    <tr><td>Median per report</td><td>Time</td><td align="right">133 s</td><td align="right">159 s</td></tr>
    <tr><td></td><td>Image attachments</td><td align="right">16</td><td align="right">22</td></tr>
    <tr><td></td><td>Tool calls</td><td align="right">25</td><td align="right">33</td></tr>
    <tr><td>Total calls across 500 reports</td><td><code>read</code></td><td align="right">8,031</td><td align="right">11,075</td></tr>
    <tr><td></td><td><code>shell</code></td><td align="right">3,656</td><td align="right">4,739</td></tr>
    <tr><td></td><td><code>patch</code></td><td align="right">1,218</td><td align="right">1,087</td></tr>
    <tr><td></td><td>All tools</td><td align="right">12,905</td><td align="right">16,901</td></tr>
  </tbody>
</table>

GPT used `read` to inspect images and files, `shell` to process CT volumes and render views, and `patch` to create or edit scripts, reports and audit files.

### Agent behavior

How often did GPT-6.3 Astra use each approach? We audited the first 200 scans, with 200 sessions per prompt. A session can appear in several rows.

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

In the overview, CT-FineBench covers 469 GPT and 95 Claude scans. CRIMSON covers 483 and 99 scans with scores for both prompts. The matched table requires all four scores. We plan to extend Claude to 500 scans.

We selected 500 patients from [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE): 200 at random and 300 to cover less common findings. For each scan and prompt, GPT chose its own views in a [fresh session](benchmark/protocol/pilot-run.md#session-instructions) without access to the reference report.

- **CE-F1 and [CRG](https://arxiv.org/abs/2505.17167):** [RadBERT](https://doi.org/10.1148/ryai.210258) read 510-token windows with 64-token overlap. A label counted as positive if any window scored at least 0.5.
- **[GREEN](https://aclanthology.org/2024.findings-emnlp.21/):** We kept full reports and raised the output limit from 1,024 to 2,048 tokens within a 4,096-token context. We reran failed judgments.
- **[CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) and [CRIMSON](https://arxiv.org/abs/2603.06183):** We scored 469 scans with published questions and 483 with valid paired judgments, respectively. GPT-6.3 Astra judged both and may favor its own reports.

Scores measure reference agreement, not diagnostic accuracy. Structured results remain provisional pending radiologist review of the translated examples.

</details>
