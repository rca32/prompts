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
let current, lastPick, visible, language, toastTimer, returnFocus
try {
  bookmarks = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'))
  asList = localStorage.getItem('prompt-shelf:view') === 'list'
} catch { /* Private browsing may restrict storage. */ }

function notify(message) {
  const toast = $('#toast')
  ;(detail.open ? detail : document.body).append(toast)
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800)
}

async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text)
    notify(message)
  } catch {
    // Embedded browsers sometimes expose writeText but reject the call.
    const fallback = document.createElement('textarea')
    fallback.className = 'sr-only'
    fallback.readOnly = true
    fallback.value = text
    const previous = document.activeElement
    const parent = detail.open ? detail : document.body
    parent.append(fallback)
    fallback.focus({preventScroll: true})
    fallback.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch {}
    fallback.remove()
    previous?.focus({preventScroll: true})
    if (ok) return notify(message)
    const field = $('#manual textarea')
    field.value = text
    $('#manual').showModal()
    field.focus()
    field.select()
  }
}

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
  quick.setAttribute('aria-label', item.title + ' 원문 복사')
  quick.onclick = () => copy(item.original, '원문을 복사했어요')
  return card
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
  const pool = items.filter(item => !savedOnly || bookmarks.has(item.id))
  const words = query.value.trim().toLowerCase().split(/\s+/)
  visible = pool.filter(item => {
    if (category && item.category !== category) return false
    const content = [item.title, item.category, ...item.tags.map(t => '#' + t), item.description,
      item.tip, item.original, item.ko, item.source, item.input?.example].join(' ').toLowerCase()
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
    $('#empty p').textContent = noSaved ? '다시 쓰고 싶은 프롬프트의 북마크를 눌러보세요.' : '검색어나 카테고리를 바꿔보세요.'
  }
}

function reset(saved) {
  category = ''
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
  $('#prompt').lang = key === 'original' ? 'en' : 'ko'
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
  $('#category').textContent = item.category
  $('#title').textContent = item.title
  $('#tip').textContent = item.tip
  $('#source').textContent = item.source ? '출처  ' + item.source : ''
  setSaveButton($('#detail .save'), item)
  chooseLanguage('original')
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
