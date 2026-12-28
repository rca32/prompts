const $ = selector => document.querySelector(selector)
const detail = $('#detail')
let toastTimer

export function notify(message) {
  const toast = $('#toast')
  ;(detail?.open ? detail : document.body).append(toast)
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800)
}

export async function copy(text, message) {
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
    const parent = detail?.open ? detail : document.body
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

