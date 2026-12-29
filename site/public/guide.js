const { copy, hideManual } = setupClipboard()

const $ = selector => document.querySelector(selector)
const items = JSON.parse($('#data').textContent)
const form = $('#plan')
const addon = $('#addon')
const model = $('#model')
const goal = $('#goal')
const scope = $('#scope')
const checks = $('#checks')
const preview = $('#preview')
const toggle = $('#toggle')
function showPreview(open) {
  preview.hidden = !open
  toggle.setAttribute('aria-expanded', open)
  toggle.textContent = open ? '접기' : '미리 보기'
}
toggle.onclick = () => showPreview(preview.hidden)
for (const item of items) addon.add(new Option(item.title, item.id))
function restoreChoices() {
  const params = new URLSearchParams(location.search)
  restoreSelect(addon, params.get('use'))
  restoreSelect(model, params.get('model'))
  compose()
}

function saveChoices() {
  updateUrl({use: addon.value, model: model.value === 'common' ? '' : model.value})
}

const instructions = {
  astra: '첫 시도가 막히면 허용된 범위에서 다른 방법으로 다시 시도해 줘. 원하는 결과 자체를 바꿔야 한다면 먼저 물어봐. 직접 확인한 결과와 확인하지 못한 부분을 구분해 줘.',
  opus: '먼저 핵심 목표와 확인할 항목을 짧게 알리고 바로 진행해 줘. 자료 조사에서는 결론을 좌우할 근거가 부족하거나 서로 충돌할 때 탐색 범위를 넓혀 줘. 결과를 보고할 때는 핵심 판단의 근거, 실제 검증 결과, 아직 확인하지 못한 부분을 구분해 줘.'
}
function compose() {
  const text = [
    goal.value.trim(),
    scope.value.trim(),
    items.find(item => item.id === addon.value)?.ko,
    checks.value.trim(),
    instructions[model.value]
  ].filter(Boolean).join('\n\n')
  hideManual()
  toggle.hidden = !text
  if (!text) showPreview(false)
  preview.textContent = text
  return text
}

goal.oninput = () => goal.setCustomValidity('')
form.oninput = compose
model.onchange = addon.onchange = saveChoices
form.onreset = () => {
  goal.setCustomValidity('')
  showPreview(false)
  requestAnimationFrame(() => { saveChoices(); compose() })
}
$('#sample').onclick = () => {
  goal.setCustomValidity('')
  goal.value = '휴대폰에서 서재의 프롬프트를 쉽게 찾을 수 있도록 검색 화면을 개선해 줘.'
  scope.value = '검색 영역의 배치와 문구는 바꿔도 돼. 검색 방식과 공통 스타일을 변경하기 전에 물어봐.'
  checks.value = '화면 폭 320px과 390px에서 검색어와 버튼이 겹치지 않는지, 검색어를 지우면 전체 목록이 복원되는지 확인해 줘.'
  if (!addon.value) addon.value = 'design-decisions'
  saveChoices()
  compose()
}
form.onsubmit = event => {
  event.preventDefault()
  if (!goal.value.trim()) {
    goal.setCustomValidity('목표를 입력하세요.')
    return goal.reportValidity()
  }
  copy(compose(), $('#copy-full'))
}
restoreChoices()
window.addEventListener('popstate', restoreChoices)

const links = [...document.querySelectorAll('aside a')]
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const active = atEnd ? links.at(-1) : links.filter(link => $(link.hash).getBoundingClientRect().top < 110).at(-1) ?? links[0]
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', markSection, {passive:true})
markSection()
