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
    assert(item.input.example && item.input.placeholder && item.input.label, file)
  }
  collection.push({...item, id})
}
assert(collection.length, '프롬프트가 필요합니다.')
collection.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
const clipboard = await readFile('clipboard.html', 'utf8')
const json = JSON.stringify(collection).replaceAll('<', '\\u003c')
await rm('dist', {recursive: true, force: true})
await cp('public', 'dist', {recursive: true})
for (const page of ['index.html', 'guide.html']) {
  const html = await readFile('public/' + page, 'utf8')
  assert(html.includes('<!--collection-->') && html.includes('<!--clipboard-->'))
  for (const [, id] of html.matchAll(/href="\.\/#([a-z0-9-]+)"/g)) {
    assert(collection.some(p => p.id === id), '연결된 프롬프트 없음 - ' + id)
  }
  await writeFile('dist/' + page, html.replace('<!--clipboard-->', clipboard).replace('<!--collection-->', () => json))
}
console.log(collection.length + '개 프롬프트 빌드 완료')
