import { cp, readdir, readFile, rm, writeFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const collection = []
for (const file of (await readdir('prompts')).sort()) {
  if (!file.endsWith('.mjs')) continue
  const id = file.slice(0, -4)
  assert.match(id, /^[a-z0-9-]+$/)
  const {default: item} = await import('./prompts/' + file)
  assert(['독립형', '추가형', '지속형'].includes(item.mode), file)
  assert(['ko', 'original'].includes(item.defaultLang ?? 'ko'), file)
  assert(Array.isArray(item.skills) && item.skills.length && item.skills.every(s => typeof s === 'string' && s.trim()), file)
  for (const key of ['title', 'category', 'description', 'tip', 'cover', 'original', 'ko']) {
    assert(typeof item[key] === 'string' && item[key].trim(), file + ' 확인 필요 - ' + key)
  }
  assert.match(item.cover, /^[a-z0-9-]+\.(webp|png|jpg)$/)
  await access('public/images/' + item.cover)
  assert(Array.isArray(item.tags) && item.tags.every(tag => typeof tag === 'string' && tag.trim()), file)
  if (item.input) {
    assert(['before', 'after'].includes(item.input.position), file)
    assert(item.input.example && item.input.label, file)
  }
  collection.push({...item, id})
}
assert(collection.length, '프롬프트가 필요합니다.')
collection.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
const clipboard = await readFile('clipboard.html', 'utf8')
await rm('dist', {recursive: true, force: true})
// Inline the small page modules so the initial view uses the URL and saved
// preferences before the first paint, even on a slow connection.
const covers = new Set(collection.map(p => p.cover))
await cp('public', 'dist', {
  recursive: true,
  filter: file => !file.endsWith('.js') && (!file.startsWith('public/images/') || covers.has(file.slice('public/images/'.length)))
})
for (const page of ['index.html', 'guide.html']) {
  const html = await readFile('public/' + page, 'utf8')
  const isShelf = page === 'index.html'
  const data = isShelf ? collection : collection.filter(p => p.mode !== '독립형').map(({ id, title, ko }) => ({ id, title, ko }))
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  const entry = isShelf ? 'app.js' : 'guide.js'
  const files = ['url.js', 'clipboard.js', entry]
  const scripts = (await Promise.all(files.map(file => readFile('public/' + file, 'utf8')))).join('\n')
  assert(!/<\/script/i.test(scripts))
  assert(html.includes('<!--collection-->') && html.includes('<!--clipboard-->') && html.includes('<!--scripts-->'))
  for (const [, id] of html.matchAll(/href="\.\/#([a-z0-9-]+)"/g)) {
    assert(collection.some(p => p.id === id), '연결된 프롬프트 없음 - ' + id)
  }
  const result = html.replace('<!--clipboard-->', clipboard)
    .replace('<!--scripts-->', () => scripts)
    .replace('<!--collection-->', () => json)
  await writeFile('dist/' + page, result)
}
console.log(collection.length + '개 프롬프트 빌드 완료')
