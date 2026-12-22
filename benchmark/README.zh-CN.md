![通用人工智能与三维 CT 报告生成：持续更新的评测基准](assets/benchmark.svg)

<p align="center"><a href="../README.md">English</a> · <strong>简体中文</strong></p>

> [!NOTE]
> **共生成 1,200 份胸部 CT 报告。** GPT-6.3 Astra 阅读了 CT-RATE 的 500 例影像，Claude Fable 5.2 阅读了其中前 100 例。每个模型针对每例检查和每种提示开启独立会话，自主选择影像视图并撰写报告。

## 评测结果

[![CT-RATE：GPT-6.3 Astra（500 例）与 Claude Fable 5.2（100 例）。圆点表示简短提示，菱形表示结构化提示。](assets/timeline-zh.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/?lang=zh)

图中 GPT 覆盖 500 例，Claude 覆盖前 100 例。GREEN\* 采用调整后的解码方案，覆盖同一批 90 例。展开「报告质量」可查看同病例对比。

[查看交互式图表 ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/?lang=zh) · [案例分析：肺结节测量 ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/case-study.html?lang=zh)

<details>
<summary>报告质量</summary>

### GPT 与 Claude：同一批 100 例的对比

**不同指标给出的排名不同。** 两种提示下，Claude 的 CT-FineBench 问答得分均更高，GPT 的 CRIMSON 得分均更高。Claude 的标签召回率更高，精确率更低。两种提示下，CE-F1 配对差值的 95% 置信区间均包含零。

| 指标 | GPT · 简短提示 | Claude · 简短提示 | GPT · 结构化提示 | Claude · 结构化提示 |
|:--|--:|--:|--:|--:|
| CE-F1 | 57.04 | 56.59 | 55.57 | 56.90 |
| CRG | 46.69 | 45.02 | 46.39 | 44.61 |
| 标签精确率（微平均） | 68.05 | 53.68 | 63.08 | 53.42 |
| 标签召回率（微平均） | 54.01 | 62.59 | 56.75 | 61.31 |
| CT-FineBench（95 例） | 35.69 | **43.70** | 35.57 | **40.11** |
| CRIMSON（92 例） | **9.92** | −27.28 | **6.68** | −30.58 |
| F1RadGraph（部分匹配） | 10.65 | 11.01 | 10.79 | 10.79 |
| RaTEScore | 56.88 | 58.69 | 59.52 | 59.46 |
| BLEU-4 | 2.40 | 2.59 | 3.45 | 3.64 |
| ROUGE-L | 12.78 | 14.45 | 13.66 | 15.37 |
| METEOR | 13.99 | 23.08 | 17.80 | 25.51 |
| BERTScore F1 | 83.53 | 83.70 | 83.61 | 84.26 |

前 100 例中，40 例随机抽取，另选 60 例以提高较少见影像表现的覆盖率。每项指标的四列均使用相同病例，质量评分统一乘以 100。CT-FineBench 和 CRIMSON 由 GPT-6.3 Astra 在隐藏报告来源的情况下评分，仍可能偏向自身生成的报告。参考报告未提及的发现也可能在 CT 上可见，诊断准确性仍需医生结合原始影像验证。

CE-F1 的配对差值（Claude − GPT）在简短提示下为 −0.45 分（95% 置信区间 −4.05 至 +3.51），在结构化提示下为 +1.32 分（−2.09 至 +5.34）。我们在两个抽样组内按患者进行 2,000 次配对自助重采样。耗时仅统计最终通过核验的尝试，各阶段的并发数和命令行工具版本有所不同。Claude 有一份报告因命令行工具退出超时，经授权额外重试一次。

**GREEN（探索性分析，90 例）。** 部分评分在收到完整报告后仍声称缺少参考报告。我们将评分文本的开头固定为“The reference report”，重复惩罚系数设为 1.05，重新评价全部 400 份报告。11 份评分达到输出长度上限。在四组均有有效评分的病例中，简短提示下 GPT 和 Claude 分别为 22.71 和 38.06，结构化提示下分别为 35.37 和 40.26。评分解释仍有明显的模板化倾向。下方 500 例的 GREEN 结果沿用原解码方案，两组分数无法直接比较。

### GPT-6.3 Astra：CT-RATE 全部 500 例

2026 年 12 月，我们使用 CT-RATE 的 500 例胸部 CT 影像评测了 GPT-6.3 Astra。[简短提示](protocol/prompt.txt)要求 GPT 描述影像所见并总结诊断意见。[结构化提示](protocol/p2-chest-v2.txt)进一步要求按十个解剖分区撰写报告、说明不确定之处，并提供了三份示例报告。CT-FineBench 和 CRIMSON 分别覆盖 469 例和 483 例，其中 452 例重合。

<table>
  <thead>
    <tr><th colspan="2" align="left">模型</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">类别</th><th align="left">指标</th><th>简短提示</th><th>结构化提示</th></tr>
  </thead>
  <tbody>
    <tr><td>临床信息提取与匹配</td><td>CE-F1</td><td align="right">59.59</td><td align="right">58.42</td></tr>
    <tr><td></td><td>CRG</td><td align="right">48.18</td><td align="right">47.92</td></tr>
    <tr><td></td><td>标签精确率</td><td align="right">71.17</td><td align="right">66.33</td></tr>
    <tr><td></td><td>标签召回率</td><td align="right">55.98</td><td align="right">58.42</td></tr>
    <tr><td></td><td>F1RadGraph（部分匹配）</td><td align="right">10.29</td><td align="right">10.94</td></tr>
    <tr><td></td><td>RaTEScore</td><td align="right">57.27</td><td align="right">59.77</td></tr>
    <tr><td>大语言模型评判</td><td>GREEN</td><td align="right">23.99</td><td align="right">25.71</td></tr>
    <tr><td></td><td>CRIMSON（483 例配对）</td><td align="right">8.31</td><td align="right">3.35</td></tr>
    <tr><td></td><td>CT-FineBench（469 例）</td><td align="right">36.29</td><td align="right">36.82</td></tr>
    <tr><td>文本相似度</td><td>BLEU-1</td><td align="right">25.17</td><td align="right">34.44</td></tr>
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
<summary>计算效率与智能体行为</summary>

### 前 100 例 · 每份通过核验的报告的中位数

| 指标 | GPT · 简短提示 | Claude · 简短提示 | GPT · 结构化提示 | Claude · 结构化提示 |
|:--|--:|--:|--:|--:|
| 耗时 | 145 s | 172 s | 179 s | 184 s |
| 图像附件数 | 16 | 23 | 21.5 | 25 |
| 工具调用次数 | 26 | 37 | 33 | 40 |

### GPT-6.3 Astra · 500 例

<table>
  <thead>
    <tr><th colspan="2" align="left">模型</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">类别</th><th align="left">指标</th><th>简短提示</th><th>结构化提示</th></tr>
  </thead>
  <tbody>
    <tr><td>每份报告的中位数</td><td>耗时</td><td align="right">133 秒</td><td align="right">159 秒</td></tr>
    <tr><td></td><td>图像附件数</td><td align="right">16</td><td align="right">22</td></tr>
    <tr><td></td><td>工具调用次数</td><td align="right">25</td><td align="right">33</td></tr>
    <tr><td>500 份报告的调用总次数</td><td><code>read</code></td><td align="right">8,031</td><td align="right">11,075</td></tr>
    <tr><td></td><td><code>shell</code></td><td align="right">3,656</td><td align="right">4,739</td></tr>
    <tr><td></td><td><code>patch</code></td><td align="right">1,218</td><td align="right">1,087</td></tr>
    <tr><td></td><td>全部工具</td><td align="right">12,905</td><td align="right">16,901</td></tr>
  </tbody>
</table>

GPT 使用 `read` 查看图像和文件，使用 `shell` 处理 CT 数据并生成视图，使用 `patch` 创建或修改脚本、报告和操作记录。

### 智能体行为

GPT-6.3 Astra 如何阅片？行为分析仅覆盖前 200 例。下表统计每种提示下的 200 次会话中，有多少次出现了相应行为。同一次会话可计入多行。

| 阅片行为 | 简短提示 | 结构化提示 |
|:---|---:|---:|
| 查看轴位图像 | 200 | 200 |
| 查看冠状位图像 | 175 | 195 |
| 查看矢状位图像 | 190 | 200 |
| 查看曲面或斜位重建图像 | 2 | 6 |
| 两次查看图像之间再次渲染 | 200 | 200 |
| 分析局部体素值或几何特征 | 124 | 159 |
| 在报告中给出以 mm 或 cm 为单位的尺寸 | 116 | 122 |
| 根据像素计算并输出实际尺寸 | 18 | 28 |

我们将图像读取记录与智能体的阅片日志匹配，并检查执行命令及输出。代码计算的尺寸与报告中的数值未必对应同一结构，这些统计不能说明测量是否准确。

</details>

<details>
<summary>评测方案</summary>

概览图中，CT-FineBench 分别覆盖 GPT 的 469 例和 Claude 的 95 例；CRIMSON 分别有 483 例和 99 例在两种提示下均获有效评分。同病例对比表仅纳入四组评分均有效的病例。后续计划将 Claude 扩展至 500 例。

我们从 [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE) 中随机抽取 200 例，另选 300 例以覆盖较少见的影像表现，每位患者仅纳入一次检查。每例检查的两种提示分别在[独立会话](protocol/pilot-run.md#session-instructions)中运行，GPT 自主选择影像视图，无法查看参考报告。

- **CE-F1 和 [CRG](https://arxiv.org/abs/2505.17167)：** [RadBERT](https://doi.org/10.1148/ryai.210258) 每次读取 510 个正文词元，相邻窗口重叠 64 个。任一窗口预测概率达到 0.5，即判该标签为阳性。
- **[GREEN](https://aclanthology.org/2024.findings-emnlp.21/)：** 保留报告全文，在 4,096 个词元的上下文内，将输出上限从 1,024 提高至 2,048 个词元。首次评分失败的报告均已重评。
- **[CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) 和 [CRIMSON](https://arxiv.org/abs/2603.06183)：** 前者覆盖有公开问题的 469 例，后者纳入两种提示均获有效评分的 483 例。两者均由 GPT-6.3 Astra 评分，可能偏向自身生成的报告。

评分反映与参考报告或标签的一致性，不代表诊断准确率。翻译示例尚待放射科医生审核，结构化提示结果为初步结果。

</details>
