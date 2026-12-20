const $ = selector => document.querySelector(selector)
const {model, dataset, date, scans, metrics, behavior} = benchmark
const featured = ['CE-F1','GREEN','CT-FineBench','CRIMSON','BLEU-1','Time']
  .map(name => metrics.find(m => m.name === name))
const views = ['Overview', 'Graph', 'Table']
const translations = {
  Overview:'概览', Graph:'图表', Table:'表格', Time:'耗时', Metric:'指标', Scans:'例数',
  'Extractor-Based Matching':'临床信息提取与匹配', 'Label precision':'标签精确率',
  'Label recall':'标签召回率', 'F1RadGraph (partial)':'F1RadGraph（部分匹配）',
  'LLM-as-Judge':'大语言模型评判', 'Text Similarity':'文本相似度',
  'Median per report':'每份报告的中位数', 'Image attachments':'图像附件数',
  'Tool calls':'工具调用次数', 'Total calls across 500 reports':'500 份报告的调用总次数',
  'All tools':'全部工具', 'Agent behavior':'智能体行为', 'Viewed axial images':'查看轴位图像',
  'Viewed coronal images':'查看冠状位图像', 'Viewed sagittal images':'查看矢状位图像',
  'Viewed curved or oblique reconstructions':'查看曲面或斜位重建图像',
  'Rendered more views between image reads':'两次查看图像之间再次渲染',
  'Analyzed voxel values or geometry in a region of interest':'分析局部体素值或几何特征',
  'Reported a size in mm or cm':'在报告中给出以 mm 或 cm 为单位的尺寸',
  'Printed a physical dimension computed from pixels':'根据像素计算并输出实际尺寸',
  points:'分', seconds:'秒', count:'数量', sessions:'会话数'
}
const notes = {
  'CE-F1':'使用滑动窗口评估 18 项标签的一致性。结构化提示与简短提示的分差为 −1.16 分（95% 区间：−2.41 至 +0.12）。',
  GREEN:'78 份报告调整解码参数后重评，其中 2 份经过第三次评分。',
  CRIMSON:'483 例配对检查。21 份报告经三次评分仍未通过校验，按缺失处理。',
  'CT-FineBench':'覆盖有公开问题的全部 469 例，每种提示各评测 11,856 道题。',
  'BLEU-1':'在整个语料库上计算生成报告与英文参考报告的单词重合度。',
  Time:'每份报告的耗时中位数，单位为秒。部分会话并发运行，可能影响耗时。'
}
const tr = key => t(key,translations[key] ?? key)
const promptName = j => t(['Simple','Structured'][j],['简短提示','结构化提示'][j])
const fullPrompt = j => promptName(j)+t(' prompt','')
const month = () => t(date,'2026 年 12 月')
const sample = n => n+t(' scans',' 例')
let view = views[0], selected = featured[0], visible = [0, 1]

$('#model').textContent = model
const marker = j => `<i aria-hidden="true" class="${j ? 'diamond' : ''}"></i>`
const format = (m, j) => m.values[j] === null ? t('Pending','待完成') : m.values[j] + (m.unit === 'seconds' ? t(' s',' 秒') : '')

function controls(selector, labels, active, change) {
  const group = $(selector)
  group.replaceChildren()
  labels.forEach((label, i) => {
    const button = document.createElement('button')
    button.innerHTML = label
    button.setAttribute('aria-pressed', active(i))
    button.onclick = () => {
      change(i)
      render()
      $(selector).children[i].focus({preventScroll:true})
    }
    group.append(button)
  })
}

function plot(m, mini) {
  if (m.values.every(v => v === null)) return `<span class="pending">${t('Pending evaluation','待评测')}</span>`
  const max = m.unit === 'seconds' ? 200 : 100
  const ticks = mini ? [0, .5, 1] : [0, .2, .4, .6, .8, 1]
  const grid = ticks.map(t => `<span class="line" style="bottom:${t*100}%"><em>${t*max}</em></span>`).join('')
  const tag = mini ? 'span' : 'button'
  const points = visible.map(j => {
    const x = visible.length === 1 ? 50 : 25 + 50*j
    const y = Number(m.values[j]) / max * 100
    const tip = `${model}<br>${fullPrompt(j)} · ${tr(m.name)} ${format(m,j)}<br>${dataset} · ${sample(m.n)}<br>${month()}`
    return `<span class="stem" style="left:${x}%;height:${y}%"></span>
      <${tag} class="point" style="left:${x}%;bottom:${y}%" aria-label="${fullPrompt(j)}: ${format(m,j)}">
        ${marker(j)}<b>${format(m,j)}</b>${mini ? '' : `<span class="tip">${tip}</span>`}
      </${tag}><span class="label" style="left:${x}%">${promptName(j)}</span>`
  }).join('')
  return `<span class="plot">${grid}${points}</span>`
}

function heading(m) {
  return `<span class="card-title">${tr(m.name)}${m.unit === 'seconds' ? ' ↓' : ''}<span>${m.n ? sample(m.n) : ''} ${view === 'Overview' ? '↗' : ''}</span></span>`
}

function table() {
  const groups = [...new Set(metrics.map(m => m.group))]
  return `<div class="panel scroll"><table><thead><tr><th>${tr('Metric')}</th><th>${tr('Scans')}</th>
    ${visible.map(j => `<th>${promptName(j)}</th>`).join('')}</tr></thead>
    ${groups.map(group => `<tbody><tr><th colspan="${visible.length+2}" scope="rowgroup">${tr(group)}</th></tr>
      ${metrics.filter(m => m.group === group).map(m =>
        `<tr><td>${tr(m.name)}</td><td>${m.n ?? '—'}</td>${visible.map(j => `<td>${format(m,j)}</td>`).join('')}</tr>`
      ).join('')}</tbody>`).join('')}</table></div>`
}

function render() {
  $('#cohort').textContent = `${dataset} · ${scans}${t(' chest CT scans',' 例胸部 CT')} · ${2*scans}${t(' reports · Evaluated ',' 份报告 · ')}${month()}`
  controls('#views', views.map(tr), i => views[i] === view, i => view = views[i])
  controls('#prompts', [0,1].map(j => `${marker(j)} ${fullPrompt(j)}`), i => visible.includes(i), i => {
    visible = visible.includes(i) ? [1-i] : [0,1]
  })
  const root = $('#results')
  $('#activities').innerHTML = `<table><thead><tr><th>${t('Activity','阅片行为')}</th>${visible.map(j =>
    `<th>${promptName(j)}</th>`).join('')}</tr></thead><tbody>${behavior.map(m =>
    `<tr><td>${tr(m.name)}</td>${visible.map(j => `<td>${m.values[j]}</td>`).join('')}</tr>`
  ).join('')}</tbody></table>`
  if (view === 'Overview') {
    root.innerHTML = `<div class="grid">${featured.map(m =>
      `<button class="tile">${heading(m)}${plot(m,true)}</button>`).join('')}</div>`
    root.querySelectorAll('.tile').forEach((tile,i) => tile.onclick = () => {
      selected = featured[i]
      view = 'Graph'
      render()
      $('.tabs').children[i].focus()
    })
  } else if (view === 'Graph') {
    root.innerHTML = `<div class="panel"><div class="tabs" role="group" aria-label="${tr('Metric')}"></div>
      ${heading(selected)}${plot(selected,false)}<div class="note">${t(selected.note,notes[selected.name])}</div></div>`
    controls('.tabs', featured.map(m => tr(m.name)), i => featured[i] === selected, i => selected = featured[i])
  } else {
    root.innerHTML = table()
  }
}

function refresh() {
  const rows = [
    t(['Model','Dataset','Evaluation','Group','Metric','Unit','Scans','Simple prompt','Structured prompt'],
      ['模型','数据集','评测时间','类别','指标','单位','例数','简短提示','结构化提示']),
    ...[...metrics, ...behavior].map(m => [model,dataset,month(),tr(m.group),tr(m.name),tr(m.unit),m.n,...m.values])
  ]
  const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n')
  $('#download').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF'+csv)
  render()
}
document.addEventListener('benchmark-language', refresh)
refresh()
