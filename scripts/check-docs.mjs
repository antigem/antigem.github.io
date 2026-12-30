// Check the finished website, including Markdown links written as absolute docs URLs.
import { existsSync, readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { lex } from '../plugins/markdown.ts'
import matter from 'gray-matter'

const dist = resolve(process.argv[2] || 'dist')
const manifest = JSON.parse(readFileSync(resolve(dist, 'docs/manifest.json'), 'utf8'))
const pages = new Map(manifest.articles.map(a => [a.slug, a]))
const byPath = new Map(manifest.articles.map(a => [resolve(dist, a.path), a]))
const images = new Set()
const ids = new Map()
let failed = 0
let links = 0
if (pages.size !== manifest.articles.length) throw Error('Duplicate slug')
const articles = [...pages.values()].map(a => {
  const file = resolve(dist, a.path)
  const {content, data} = matter(readFileSync(file, 'utf8'))
  function issue(text) {
    console.error(a.slug, text)
    failed++
  }
  if (!data.title || !data.description || data.draft) issue('Missing front matter or draft page')
  if (!existsSync(resolve(dist, a.url, 'index.html'))) issue('Missing page shell')
  const {md, tokens} = lex(content)
  const headings = new Set()
  md.walkTokens(tokens, t => {
    if (t.type === 'heading') headings.add(t.id)
  })
  ids.set(a.slug, headings)
  return {a, file, issue, md, tokens}
})
for (const {a, file, issue, md, tokens} of articles) {
  md.walkTokens(tokens, t => {
    if (!['link','image'].includes(t.type) || /^(?:https?:|mailto:|tel:)/.test(t.href)) return
    if (t.type === 'image') {
      const src = t.href
      images.add(src)
      if (!t.text) issue('Missing alternative text for ' + src)
      const paths = src.startsWith('/screens/') ? [480,960].map(w => src.replace('/screens/', '/screens/' + w + '/')) : [src]
      for (const path of paths) if (!existsSync(resolve(dist, '.' + path))) issue('Missing ' + path)
      return
    }
    links++
    const [path, hash] = t.href.split('#')
    const target = !path ? a : path.startsWith('/docs/') ? pages.get(path.slice(6).replace(/\/$/,'')) : byPath.get(resolve(dirname(file),path))
    if (!target) {
      if (path.startsWith('/') && existsSync(resolve(dist,'.' + path))) return
      issue('No route ' + t.href)
    } else if (hash && !ids.get(target.slug)?.has(decodeURIComponent(hash))) issue('No heading ' + t.href)
  })
}
console.log(pages.size, 'articles,', links, 'local links,', images.size, 'image sources,', failed, 'issues')
if (failed) process.exitCode = 1
