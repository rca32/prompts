function setupClipboard() {
  const detail = document.querySelector('#detail')
  const manual = document.querySelector('#manual')
  const toast = document.querySelector('#toast')
  let toastTimer
  let trigger
  let attempt = 0

  function notify(message) {
    const parent = detail?.open ? detail : document.body
    parent.append(toast)
    toast.textContent = message
    toast.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800)
  }

  function hideManual() {
    attempt++
    manual.hidden = true
    manual.querySelector('textarea').value = ''
  }

  manual.querySelector('button').onclick = () => {
    hideManual()
    trigger?.focus()
  }

  async function copy(text, button) {
    hideManual()
    toast.classList.remove('show')
    const pending = attempt
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      if (pending !== attempt || !button.isConnected) return
      // Keep the selection inside the active dialog when clipboard access is blocked.
      const field = manual.querySelector('textarea')
      trigger = button
      button.closest('.detail-footer, article, form').append(manual)
      field.value = text
      manual.hidden = false
      field.focus({preventScroll: true})
      field.select()
      let ok = false
      try { ok = document.execCommand('copy') } catch {}
      if (!ok) {
        manual.scrollIntoView({block: 'nearest'})
        return
      }
      manual.hidden = true
      field.value = ''
      button.focus({preventScroll: true})
    }
    if (pending === attempt) notify('복사했습니다')
  }
  return { copy, hideManual, notify }
}
