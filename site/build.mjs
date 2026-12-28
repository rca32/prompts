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
const html = await readFile('public/index.html', 'utf8')
const json = JSON.stringify(collection).replaceAll('<', '\\u003c')
await rm('dist', {recursive: true, force: true})
await cp('public', 'dist', {recursive: true})
await writeFile('dist/index.html', html.replace('<!--collection-->', () => json))
console.log(collection.length + '개 프롬프트 빌드 완료')
