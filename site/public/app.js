import { notify, copy } from './clipboard.js'
const mode = document.querySelector('#mode')
const skill = document.querySelector('#skill')
const $ = selector => document.querySelector(selector)
const items = JSON.parse($('#data').textContent)
const shelf = $('#results')
const query = $('#query')
const detail = $('#detail')
const context = $('#context')
const drafts = new Map()
const storageKey = 'prompt-shelf:bookmarks'
let category = ''
let savedOnly = false
let asList = false
let bookmarks = new Set()
let current, lastPick, visible, language, returnFocus
try {
  bookmarks = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'))
  asList = localStorage.getItem('prompt-shelf:view') === 'list'
} catch { /* Private browsing may restrict storage. */ }

function setSaveButton(button, item) {
  const active = bookmarks.has(item.id)
  button.title = active ? '북마크 해제' : '북마크 추가'
  button.setAttribute('aria-label', item.title + ' ' + button.title)
  button.setAttribute('aria-pressed', active)
  button.onclick = () => {
    if (active) bookmarks.delete(item.id)
    else bookmarks.add(item.id)
    try {
      localStorage.setItem(storageKey, JSON.stringify([...bookmarks]))
      notify(active ? '북마크에서 삭제했어요' : '북마크에 저장했어요')
    } catch {
      notify('이 탭을 닫기 전까지만 변경사항이 유지돼요')
    }
    if (detail.open) setSaveButton(button, item)
    render()
    if (!detail.open) {
      const next = document.getElementById('save-' + item.id) ?? $('#saved')
      next.focus({preventScroll: true})
    }
  }
}

function makeCard(item) {
  const card = $('#card').content.cloneNode(true)
  card.querySelector('img').src = 'images/' + item.cover
  card.querySelector('img').loading = item.order <= 2 ? 'eager' : 'lazy'
  card.querySelector('.meta').textContent = item.category + '  ·  ' + item.mode
  const link = card.querySelector('a')
  link.href = '#' + item.id
  link.textContent = item.title
  card.querySelector('p').textContent = item.description
  for (const tag of item.tags) {
    const span = document.createElement('span')
    span.textContent = '#' + tag
    card.querySelector('.tags').append(span)
  }
  const save = card.querySelector('.save')
  save.id = 'save-' + item.id
  setSaveButton(save, item)
  const quick = card.querySelector('.quick')
  const lang = item.defaultLang ?? 'ko'
  quick.title = (lang === 'ko' ? '한국어' : '영문') + ' 복사'
  quick.setAttribute('aria-label', item.title + ' ' + quick.title)
  quick.onclick = () => copy(item[lang], '프롬프트를 복사했어요')
  return card
}

for (const value of new Set(items.map(p => p.mode))) mode.add(new Option(value))
for (const value of new Set(items.flatMap(p => p.skills))) skill.add(new Option(value))
mode.onchange = skill.onchange = render
$('#filter').onclick = () => {
  $('#filters').hidden = !$('#filters').hidden
  $('#filter').setAttribute('aria-expanded', !$('#filters').hidden)
}
$('#clear').onclick = () => {
  mode.value = skill.value = ''
  render()
}

const categories = ['', ...new Set(items.map(item => item.category))]
for (const name of categories) {
  const button = document.createElement('button')
  button.textContent = name || '전체'
  button.onclick = () => {
    category = name
    render()
  }
  $('#categories').append(button)
}

function render() {
  const filters = [mode.value, skill.value].filter(Boolean).length
  $('#filter span').textContent = filters ? '필터 ' + filters : '필터'
  $('#filter').classList.toggle('active', filters > 0)
  const pool = items.filter(item => !savedOnly || bookmarks.has(item.id))
  const words = query.value.trim().toLowerCase().split(/\s+/)
  visible = pool.filter(item => {
    if (category && item.category !== category) return false
    if (mode.value && item.mode !== mode.value) return false
    if (skill.value && !item.skills.includes(skill.value)) return false
    const content = [item.title, item.mode, ...item.skills, item.category, ...item.tags.map(t => '#' + t), item.description,
      item.tip, item.original, item.ko, item.zh, item.source, item.input?.example].join(' ').toLowerCase()
    return words.every(word => content.includes(word))
  })
  $('#saved').setAttribute('aria-pressed', savedOnly)
  $('#cards').setAttribute('aria-pressed', !asList)
  $('#rows').setAttribute('aria-pressed', asList)
  $('#categories').querySelectorAll('button').forEach((button, i) => {
    button.setAttribute('aria-pressed', categories[i] === category)
  })
  $('#random').disabled = !visible.length
  $('#count').textContent = '프롬프트 ' + visible.length + '개'
  shelf.classList.toggle('list', asList)
  shelf.replaceChildren(...visible.map(makeCard))
  $('#empty').hidden = !!visible.length
  if (!visible.length) {
    const noSaved = savedOnly && !pool.length
    $('#empty h2').textContent = noSaved ? '아직 북마크가 없어요' : '일치하는 프롬프트가 없어요'
    $('#empty p').textContent = noSaved ? '다시 쓰고 싶은 프롬프트의 북마크를 눌러보세요.' : '검색어나 필터를 바꿔보세요.'
  }
}

function reset(saved) {
  category = ''
  mode.value = skill.value = ''
  query.value = ''
  savedOnly = saved
  render()
}
$('#reset').onclick = () => { reset(false); query.focus() }
$('#saved').onclick = () => reset(!savedOnly)
query.oninput = render
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !document.querySelector('dialog[open]') && document.activeElement !== query) {
    event.preventDefault()
    query.focus()
  }
})
for (const button of [$('#cards'), $('#rows')]) {
  button.onclick = () => {
    asList = button.id === 'rows'
    try { localStorage.setItem('prompt-shelf:view', asList ? 'list' : 'grid') } catch {}
    render()
  }
}
$('#random').onclick = () => {
  const options = visible.filter(item => item !== lastPick)
  lastPick = options[Math.floor(Math.random() * options.length)] ?? visible[0]
  location.hash = lastPick.id
}

function chooseLanguage(key) {
  language = key
  $('#original').setAttribute('aria-pressed', key === 'original')
  $('#ko').setAttribute('aria-pressed', key === 'ko')
  $('#zh').setAttribute('aria-pressed', key === 'zh')
  $('#prompt').lang = key === 'original' ? 'en' : key
  $('#prompt').textContent = current[key]
}

function updateInput() {
  drafts.set(current.id, context.value)
  $('#example').textContent = context.value ? '지우기' : '예시 넣기'
  $('#copy-full span').textContent = context.value.trim() ? '입력 내용과 함께 복사' : '프롬프트 복사'
}
context.oninput = updateInput
$('#example').onclick = () => {
  context.value = context.value ? '' : current.input.example
  updateInput()
  context.focus()
}
$('#original').onclick = () => chooseLanguage('original')
$('#ko').onclick = () => chooseLanguage('ko')
$('#zh').onclick = () => chooseLanguage('zh')
$('#copy-full').onclick = () => {
  const text = current[language]
  const entry = context.value.trim()
  const composed = !entry ? text : current.input.position === 'before'
    ? entry + '\n\n' + text : text + ' ' + entry
  copy(composed, entry ? '입력 내용과 함께 복사했어요' : '프롬프트를 복사했어요')
}

function route() {
  const item = items.find(p => p.id === location.hash.slice(1))
  if (!item) {
    detail.close()
    document.title = 'Prompt Shelf · 나의 프롬프트 서재'
    if (returnFocus) {
      const target = returnFocus === 'random' ? $('#random') : shelf.querySelector('a[href="#' + returnFocus + '"]')
      ;(target ?? $('#saved')).focus({preventScroll: true})
      returnFocus = null
    }
    return
  }
  current = item
  if (!detail.open) returnFocus = document.activeElement === $('#random') ? 'random' : item.id
  document.title = item.title + ' · Prompt Shelf'
  $('#category').textContent = item.category + '  ·  ' + item.mode
  $('#skills').textContent = '활용 능력  ·  ' + item.skills.join(' / ')
  $('#compose').hidden = item.mode === '독립형'
  $('#compose').href = 'guide.html?use=' + item.id + '#builder'
  $('#title').textContent = item.title
  $('#tip').textContent = item.tip
  $('#source').textContent = item.source ? '출처  ' + item.source : ''
  if (item.sourceUrl) {
    const link = document.createElement('a')
    link.href = item.sourceUrl
    link.textContent = item.source
    $('#source').replaceChildren('출처  ', link)
  }
  $('#zh').hidden = !item.zh
  setSaveButton($('#detail .save'), item)
  chooseLanguage(item.defaultLang ?? 'ko')
  $('#custom').hidden = !item.input
  if (item.input) {
    $('.field-title label').textContent = item.input.label
    context.placeholder = item.input.placeholder
  }
  context.value = drafts.get(item.id) ?? ''
  updateInput()
  detail.showModal()
  $('.detail-content').scrollTop = 0
}

function closePrompt() {
  history.replaceState(null, '', location.pathname + location.search)
  route()
}
$('#close').onclick = closePrompt
detail.oncancel = event => { event.preventDefault(); closePrompt() }
detail.onclick = event => {
  if (event.target !== detail) return
  const box = detail.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closePrompt()
}
window.addEventListener('hashchange', route)
render()
route()
