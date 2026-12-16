![通用人工智能与三维 CT 报告生成：持续更新的评测基准](assets/benchmark.svg)

<p align="center"><a href="../README.md">English</a> · <strong>简体中文</strong></p>

> [!NOTE]
> GPT-6.3 Astra 自主阅读了 100 例三维胸部 CT 影像，并为每例检查撰写了放射学报告。两种提示下，每份报告的耗时中位数均不到 3 分钟。我们将用同一批影像对比 GPT 与领域先进专用模型的表现。

## 评测结果

[![简短提示与结构化提示：CE-F1 57.04 和 55.57；GREEN 23.36 和 24.07；CT-FineBench 35.69 和 35.57；CRIMSON 9.23 和 6.65；BLEU-1 25.11 和 34.46；每份报告耗时中位数 145 秒和 179 秒。](assets/timeline-zh.svg)](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

2026 年 12 月，我们使用 CT-RATE 的 100 例胸部 CT 影像评测了 GPT-6.3 Astra。[简短提示](protocol/prompt.txt)要求 GPT 描述影像所见并总结诊断意见。[结构化提示](protocol/p2-chest-v2.txt)进一步要求按十个解剖分区撰写报告、说明不确定之处，并提供了三份示例报告。CT-FineBench 覆盖 95 例。

[查看交互式图表 ↗](https://renjie-liang.github.io/AGI-3DCT-Reporting/)

<details>
<summary>报告质量</summary>

<table>
  <thead>
    <tr><th colspan="2" align="left">模型</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">类别</th><th align="left">指标</th><th>简短提示</th><th>结构化提示</th></tr>
  </thead>
  <tbody>
    <tr><td>临床信息提取与匹配</td><td>CE-F1</td><td align="right">57.04</td><td align="right">55.57</td></tr>
    <tr><td></td><td>CRG</td><td align="right">46.69</td><td align="right">46.39</td></tr>
    <tr><td></td><td>标签精确率</td><td align="right">68.05</td><td align="right">63.08</td></tr>
    <tr><td></td><td>标签召回率</td><td align="right">54.01%</td><td align="right">56.75%</td></tr>
    <tr><td></td><td>F1RadGraph（部分匹配）</td><td align="right">10.65</td><td align="right">10.79</td></tr>
    <tr><td></td><td>RaTEScore</td><td align="right">56.88</td><td align="right">59.52</td></tr>
    <tr><td>大语言模型评判</td><td>GREEN</td><td align="right">23.36</td><td align="right">24.07</td></tr>
    <tr><td></td><td>CRIMSON（93 例配对）</td><td align="right">9.23</td><td align="right">6.65</td></tr>
    <tr><td></td><td>CT-FineBench（95 例）</td><td align="right">35.69</td><td align="right">35.57</td></tr>
    <tr><td>文本相似度</td><td>BLEU-1</td><td align="right">25.11</td><td align="right">34.46</td></tr>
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
<summary>计算效率</summary>

<table>
  <thead>
    <tr><th colspan="2" align="left">模型</th><th colspan="2">GPT-6.3 Astra</th></tr>
    <tr><th align="left">类别</th><th align="left">指标</th><th>简短提示</th><th>结构化提示</th></tr>
  </thead>
  <tbody>
    <tr><td>每份报告的中位数</td><td>耗时</td><td align="right">145 秒</td><td align="right">179 秒</td></tr>
    <tr><td></td><td>图像附件数</td><td align="right">16</td><td align="right">21.5</td></tr>
    <tr><td></td><td>工具调用次数</td><td align="right">26</td><td align="right">33</td></tr>
    <tr><td>每 100 份报告的调用总次数</td><td><code>read</code></td><td align="right">1,653</td><td align="right">2,224</td></tr>
    <tr><td></td><td><code>shell</code></td><td align="right">761</td><td align="right">981</td></tr>
    <tr><td></td><td><code>patch</code></td><td align="right">231</td><td align="right">191</td></tr>
    <tr><td></td><td>全部工具</td><td align="right">2,645</td><td align="right">3,396</td></tr>
  </tbody>
</table>

GPT 使用 `read` 查看图像和文件，使用 `shell` 处理 CT 数据并生成视图，使用 `patch` 创建或修改脚本、报告和操作记录。

</details>

<details>
<summary>评测方案</summary>

#### 1. 评测概述

我们从 [CT-RATE](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE) 中选取 100 例胸部 CT，每位患者只选一次检查。其中 40 例随机抽取，另选 60 例以覆盖更多较少见的影像表现。每例检查分别使用两种提示，共生成 200 份报告。按照[会话设置](protocol/pilot-run.md#session-instructions)，GPT 在独立的新会话中使用 Python 和影像查看工具，自主选择切片、观察平面和窗宽窗位，无法查看该患者的参考报告。

两种提示使用相同的英文参考报告和数据集标签。自动评分反映与这些参考信息的一致性，临床准确性仍需放射科医生对照原始影像独立评估。部分会话并发运行，可能影响耗时。一个图像附件可包含多张切片。

#### 2. 各指标的评测设置

- 滑动窗口 CE-F1 和 CRG。为避免 [RadBERT](https://doi.org/10.1148/ryai.210258) 只读取前 512 个词元，我们将影像所见与诊断意见合并后分段。每个窗口包含最多 510 个正文词元和两个特殊词元，相邻窗口重叠 64 个正文词元。对 CT-RATE 的 18 项异常标签，任一窗口预测概率达到 0.5 即判该项为阳性。我们以数据集自动生成的标签为对照，按各项阳性病例数加权计算 CE-F1，并汇总各项误报和漏报等计数计算 [CRG](https://arxiv.org/abs/2505.17167)。
- 全文 [GREEN](https://aclanthology.org/2024.findings-emnlp.21/)。我们取消了每份报告 300 个英文单词的限制，将 [CheapCT](https://github.com/renjie-liang/CheapCT/tree/ed337d06e8fc0361ea1602cfbf98fab862620a83) 的生成上限从 1,024 个词元提高至 2,048 个。模型上下文仍为 4,096 个词元，优先保留两份报告的全文。首次评测得到 82 例完整配对结果。重评时，对 17 次提前结束的输出设置最低生成长度 64 个词元，对 4 次达到长度上限的输出将重复惩罚系数调至 1.05。图表中的结果覆盖全部 100 例。
- 其他指标。BERTScore 对长文本按 510 个词元分段，RaTEScore 对完整实体编码。[CT-FineBench](https://huggingface.co/datasets/csyrf/CT-FineBench) 为 95 例提供了问题。我们先计算每份报告的平均答题得分，再对报告等权平均。CT-FineBench 和 CRIMSON 均使用 GPT-6.3 Astra 评分，可能偏向自身生成的报告。

- CRIMSON。简短提示和结构化提示分别有 96 份和 95 份报告获得有效评分。另有 9 份报告在三次评测中均出现预测所见编号重复使用的情况，评分记为缺失。仅对两种提示下均获得有效评分的 93 例进行配对比较。

我们在各抽样组内按患者配对重抽样 2,000 次，估计分差的 95% 区间。

| 指标 | 简短提示 | 结构化提示 | 分差（结构化提示 − 简短提示，95% 区间） |
|:---|---:|---:|---:|
| CE-F1 | 57.04 | 55.57 | −1.47（−4.39 至 +1.51） |
| CRG | 46.69 | 46.39 | −0.30（−1.74 至 +1.07） |

为便于复现，示例保留了 CT-RATE 发布的英文译文，部分措辞带有翻译痕迹。示例尚待放射科医生审核，结构化提示的结果为初步结果。

</details>
