const $ = selector => document.querySelector(selector)
const {model, dataset, date, scans, metrics, behavior} = benchmark
const featured = ['CE-F1','GREEN','CT-FineBench','CRIMSON','BLEU-1','Time']
  .map(name => metrics.find(m => m.name === name))
const views = ['Overview', 'Graph', 'Table']
const prompts = ['Simple', 'Structured']
let view = views[0], selected = featured[0], visible = [0, 1]

$('#model').textContent = model
$('#cohort').textContent = `${dataset} · ${scans} chest CT scans · ${2 * scans} reports · Evaluated ${date}`
const marker = j => `<i aria-hidden="true" class="${j ? 'diamond' : ''}"></i>`
const format = (m, j) => m.values[j] === null ? 'Pending' : m.values[j] + (m.unit === 'seconds' ? ' s' : '')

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
  if (m.values.every(v => v === null)) return '<span class="pending">Pending evaluation</span>'
  const max = m.unit === 'seconds' ? 200 : 100
  const ticks = mini ? [0, .5, 1] : [0, .2, .4, .6, .8, 1]
  const grid = ticks.map(t => `<span class="line" style="bottom:${t*100}%"><em>${t*max}</em></span>`).join('')
  const tag = mini ? 'span' : 'button'
  const points = visible.map(j => {
    const x = visible.length === 1 ? 50 : 25 + 50*j
    const y = Number(m.values[j]) / max * 100
    const tip = `${model}<br>${prompts[j]} prompt · ${m.name} ${format(m,j)}<br>${dataset} · ${m.n} scans<br>${date}`
    return `<span class="stem" style="left:${x}%;height:${y}%"></span>
      <${tag} class="point" style="left:${x}%;bottom:${y}%" aria-label="${prompts[j]} prompt: ${format(m,j)}">
        ${marker(j)}<b>${format(m,j)}</b>${mini ? '' : `<span class="tip">${tip}</span>`}
      </${tag}><span class="label" style="left:${x}%">${prompts[j]}</span>`
  }).join('')
  return `<span class="plot">${grid}${points}</span>`
}

function heading(m) {
  return `<span class="card-title">${m.name}${m.unit === 'seconds' ? ' ↓' : ''}<span>${m.n ? m.n+' scans' : ''} ${view === 'Overview' ? '↗' : ''}</span></span>`
}

function table() {
  const groups = [...new Set(metrics.map(m => m.group))]
  return `<div class="panel scroll"><table><thead><tr><th>Metric</th><th>Scans</th>
    ${visible.map(j => `<th>${prompts[j]}</th>`).join('')}</tr></thead>
    ${groups.map(group => `<tbody><tr><th colspan="${visible.length+2}" scope="rowgroup">${group}</th></tr>
      ${metrics.filter(m => m.group === group).map(m =>
        `<tr><td>${m.name}</td><td>${m.n ?? '—'}</td>${visible.map(j => `<td>${format(m,j)}</td>`).join('')}</tr>`
      ).join('')}</tbody>`).join('')}</table></div>`
}

function render() {
  controls('#views', views, i => views[i] === view, i => view = views[i])
  controls('#prompts', prompts.map((p,j) => `${marker(j)} ${p} prompt`), i => visible.includes(i), i => {
    visible = visible.includes(i) ? [1-i] : [0,1]
  })
  const root = $('#results')
  $('#activities').innerHTML = `<table><thead><tr><th>Activity</th>${visible.map(j =>
    `<th>${prompts[j]}</th>`).join('')}</tr></thead><tbody>${behavior.map(m =>
    `<tr><td>${m.name}</td>${visible.map(j => `<td>${m.values[j]}</td>`).join('')}</tr>`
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
    root.innerHTML = `<div class="panel"><div class="tabs" role="group" aria-label="Metric"></div>
      ${heading(selected)}${plot(selected,false)}<div class="note">${selected.note}</div></div>`
    controls('.tabs', featured.map(m => m.name), i => featured[i] === selected, i => selected = featured[i])
  } else {
    root.innerHTML = table()
  }
}

const rows = [
  ['Model','Dataset','Evaluation','Group','Metric','Unit','Scans','Simple prompt','Structured prompt'],
  ...[...metrics, ...behavior].map(m => [model,dataset,date,m.group,m.name,m.unit,m.n,...m.values])
]
const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n')
$('#download').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
render()
