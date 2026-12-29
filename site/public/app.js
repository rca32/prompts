const { notify, copy, hideManual } = setupClipboard()
const $ = selector => document.querySelector(selector)
const mode = $('#mode')
const skill = $('#skill')
const items = JSON.parse($('#data').textContent)
const shelf = $('#results')
const query = $('#query')
const detail = $('#detail')
const context = $('#context')
const drafts = new Map()
const storageKey = 'prompt-shelf:bookmarks'
const pageSize = 6
const categories = ['', ...new Set(items.map(item => item.category))]
let limit = pageSize
let category = ''
let savedOnly = false
let asList = false
let preferredList = false
let bookmarks = new Set()
let current, lastPick, visible, language, returnFocus
try {
  bookmarks = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'))
  preferredList = localStorage.getItem('prompt-shelf:view') === 'list'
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
    } catch {
      notify('북마크는 이 탭에서만 유지됩니다')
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
  const link = card.querySelector('a')
  link.href = '#' + item.id
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    openPrompt(item)
  }
  link.textContent = item.title
  card.querySelector('p').textContent = item.description
  const save = card.querySelector('.save')
  save.id = 'save-' + item.id
  setSaveButton(save, item)
  const quick = card.querySelector('.quick')
  const lang = item.defaultLang ?? 'ko'
  const action = (lang === 'ko' ? '한국어' : '영어') + ' 복사'
  quick.querySelector('span').textContent = action
  quick.setAttribute('aria-label', item.title + ' ' + action)
  quick.onclick = () => copy(item[lang], quick)
  return card
}

for (const value of new Set(items.map(p => p.mode))) mode.add(new Option(value))
const skillNames = {
  '멀티모달': '이미지 분석',
  '자율 검증': '결과 확인',
  '복합 작업': '여러 작업 처리',
  '장기 맥락 유지': '이전 내용 기억',
  '단계별 추론': '단계별 분석'
}
for (const value of new Set(items.flatMap(p => p.skills))) {
  skill.add(new Option(skillNames[value] ?? value, value))
}

function restoreFilters() {
  const state = new URLSearchParams(location.search)
  category = categories.includes(state.get('category')) ? state.get('category') : ''
  savedOnly = state.get('saved') === '1'
  query.value = state.get('q') ?? ''
  restoreSelect(mode, state.get('mode'))
  restoreSelect(skill, state.get('skill'))
  asList = state.has('view') ? state.get('view') === 'list' : preferredList
  limit = pageSize * Math.min(Math.ceil(items.length / pageSize), Math.max(1, parseInt(state.get('page'), 10) || 1))
  showFilters(Boolean(mode.value || skill.value))
  render()
}

function applyFilters() {
  limit = pageSize
  updateUrl({q: query.value, category, saved: savedOnly ? '1' : '', mode: mode.value, skill: skill.value, page: ''})
  render()
}

function showFilters(open) {
  $('#filters').hidden = !open
  $('#filter').setAttribute('aria-expanded', open)
}

mode.onchange = skill.onchange = applyFilters
$('#filter').onclick = () => {
  showFilters($('#filters').hidden)
}
$('#clear').onclick = () => {
  mode.value = skill.value = ''
  applyFilters()
}

for (const name of categories) {
  const button = document.createElement('button')
  button.textContent = name || '전체'
  button.onclick = () => {
    category = name
    applyFilters()
  }
  $('#categories').append(button)
}

function render() {
  hideManual()
  const active = Boolean(mode.value || skill.value)
  $('#filter').classList.toggle('active', active)
  $('#filter').setAttribute('aria-label', active ? '필터 적용 중' : '필터')
  $('#clear').disabled = !active
  const pool = items.filter(item => !savedOnly || bookmarks.has(item.id))
  const words = query.value.trim().toLowerCase().split(/\s+/)
  visible = pool.filter(item => {
    if (category && item.category !== category) return false
    if (mode.value && item.mode !== mode.value) return false
    if (skill.value && !item.skills.includes(skill.value)) return false
    const content = [item.title, item.mode, ...item.skills, ...item.skills.map(s => skillNames[s]), item.category, ...item.tags.map(t => '#' + t), item.description,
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
  shelf.replaceChildren(...visible.slice(0, limit).map(makeCard))
  $('#more').hidden = visible.length <= limit
  $('#empty').hidden = !!visible.length
  if (!visible.length) {
    const noSaved = savedOnly && !pool.length
    $('#empty h2').textContent = noSaved ? '북마크가 없습니다' : '검색 결과가 없습니다'
  }
}

$('#more').onclick = () => {
  const next = limit
  limit += pageSize
  updateUrl({page: limit / pageSize})
  render()
  shelf.children[next].querySelector('a').focus({preventScroll: true})
}

function reset() {
  category = ''
  mode.value = skill.value = ''
  query.value = ''
  savedOnly = false
  applyFilters()
}
$('#reset').onclick = () => { reset(); query.focus() }
$('#saved').onclick = () => { savedOnly = !savedOnly; applyFilters() }
query.oninput = applyFilters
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
    const view = asList ? 'list' : 'grid'
    updateUrl({view})
    preferredList = asList
    try { localStorage.setItem('prompt-shelf:view', view) } catch {}
    render()
  }
}
$('#random').onclick = () => {
  const options = visible.filter(item => item !== lastPick)
  lastPick = options[Math.floor(Math.random() * options.length)] ?? visible[0]
  openPrompt(lastPick)
}

function openPrompt(item) {
  history.pushState({fromShelf: true}, '', '#' + item.id)
  route()
}

function chooseLanguage(key) {
  hideManual()
  language = key
  $('#original').setAttribute('aria-pressed', key === 'original')
  $('#ko').setAttribute('aria-pressed', key === 'ko')
  $('#zh').setAttribute('aria-pressed', key === 'zh')
  $('#prompt').lang = key === 'original' ? 'en' : key
  $('#prompt').textContent = current[key]
}

function updateInput() {
  hideManual()
  drafts.set(current.id, context.value)
  $('#example').textContent = context.value ? '입력 지우기' : '예시 넣기'
  $('#copy-full span').textContent = context.value.trim() ? '입력 포함 복사' : '프롬프트 복사'
}
context.oninput = updateInput
$('#example').onclick = () => {
  context.value = context.value ? '' : current.input.example
  updateInput()
  context.focus()
}
for (const button of document.querySelectorAll('.language button')) {
  button.onclick = () => {
    chooseLanguage(button.id)
    updateUrl({lang: button.id})
  }
}
$('#copy-full').onclick = () => {
  const text = current[language]
  const entry = context.value.trim()
  const composed = !entry ? text : current.input.position === 'before'
    ? entry + '\n\n' + text : text + ' ' + entry
  copy(composed, $('#copy-full'))
}

function route() {
  hideManual()
  const item = items.find(p => p.id === location.hash.slice(1))
  if (!item) {
    detail.close()
    document.title = '프롬프트 서재'
    if (returnFocus) {
      const target = returnFocus === 'random' ? $('#random') : shelf.querySelector('a[href="#' + returnFocus + '"]')
      const focusTarget = target ?? $('#saved')
      focusTarget.focus({preventScroll: true})
      returnFocus = null
    }
    return
  }
  current = item
  if (!detail.open) returnFocus = document.activeElement === $('#random') ? 'random' : item.id
  document.title = item.title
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
  const lang = new URLSearchParams(location.search).get('lang')
  chooseLanguage(['original', 'ko', 'zh'].includes(lang) && item[lang] ? lang : item.defaultLang ?? 'ko')
  $('#custom').hidden = !item.input
  if (item.input) {
    $('.field-title label').textContent = item.input.label
  }
  context.value = drafts.get(item.id) ?? ''
  updateInput()
  detail.showModal()
  $('.detail-content').scrollTop = 0
}

function closePrompt() {
  if (history.state?.fromShelf) return history.back()
  const url = new URL(location.href)
  url.hash = ''
  url.searchParams.delete('lang')
  history.replaceState(null, '', url)
  route()
}
// Click and tap use the native popover. A mouse or keyboard can also preview it.
const help = $('#help')
const tip = $('#tip')
function showTip() {
  if (!tip.matches(':popover-open')) tip.showPopover()
}
help.onpointerenter = event => { if (event.pointerType === 'mouse') showTip() }
help.onfocus = () => { if (help.matches(':focus-visible')) showTip() }
help.onblur = () => tip.hidePopover()
help.onpointerleave = () => { if (!help.matches(':focus')) tip.hidePopover() }

$('#close').onclick = closePrompt
detail.oncancel = event => { event.preventDefault(); closePrompt() }
detail.onclick = event => {
  if (event.target !== detail) return
  const box = detail.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closePrompt()
}
window.addEventListener('popstate', () => {
  if (!location.hash) restoreFilters()
  route()
})
restoreFilters()
route()
