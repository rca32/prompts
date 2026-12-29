function updateUrl(values) {
  const url = new URL(location.href)
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(history.state, '', url)
}

function restoreSelect(select, value) {
  select.value = value ?? ''
  if (select.selectedIndex < 0) select.selectedIndex = 0
}
