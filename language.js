const languageButton = document.getElementById('language')
const languageKey = 'agi-3dct-reporting.language'
let language = new URLSearchParams(location.search).get('lang')
if (!language) {
  try { language = localStorage.getItem(languageKey) } catch {}
}
let zh = language === 'zh'
const t = (en, cn) => zh ? cn : en
const originals = new Map()
for (const node of document.querySelectorAll('[data-zh]')) {
  originals.set(node, node.innerHTML)
}
const links = [...document.querySelectorAll('a[data-local]')].map(a => [a, a.getAttribute('href')])
function translatePage() {
  document.documentElement.lang = t('en', 'zh-CN')
  languageButton.textContent = t('中文', 'English')
  languageButton.lang = t('zh-CN', 'en')
  for (const [node, english] of originals) node.innerHTML = t(english, node.dataset.zh)
  for (const [link, href] of links) link.href = href + '?lang=' + t('en','zh')
  for (const node of document.querySelectorAll('[data-label-zh]')) {
    const attr = node.tagName === 'IMG' ? 'alt' : 'aria-label'
    node.dataset.labelEn ??= node.getAttribute(attr)
    node.setAttribute(attr, t(node.dataset.labelEn,node.dataset.labelZh))
  }
}
languageButton.addEventListener('click', () => {
  zh = !zh
  const code = t('en','zh')
  try { localStorage.setItem(languageKey,code) } catch {}
  const url = new URL(location.href)
  url.searchParams.set('lang',code)
  try { history.replaceState(null,'',url) } catch {}
  translatePage()
  document.dispatchEvent(new Event('benchmark-language'))
})
translatePage()
