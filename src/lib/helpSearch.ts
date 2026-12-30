import { pages, sections } from 'virtual:docs'
import helpText from 'virtual:help-text'

const clean = (s: string) => s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const normalize = (s: string) => clean(s)
  .replace(/\b(open code|git hub|git lab|anti gem|chat gpt)\b/g, m => m.replace(' ', ''))
  .replace(/\b(approvals?|permissions?)\b/g, 'permission')
  .replace(/\b(reconnect|reconnecting|reconnection)\b/g, 'connect')
  .replace(/\b(log in|login|sign in|signin)\b/g, 'signin')
  .replace(/\b(analyser|analyse|analyze|analyzer)\b/g, 'analyze')
  .replace(/\b(invalid credentials|invalid key|unauthorized|key rejected)\b/g, '401')
  .replace(/\b(trash|dustbin)\b/g, 'recycle bin')

const entries = pages.flatMap((p) => {
  const section = sections.find(s => s.slug === p.section)?.title ?? ''
  return [{ id: '', text: p.title }, ...p.headings].map(h => {
    const body = helpText[p.slug]?.[h.id] ?? ''
    const label = normalize(h.text)
    const context = normalize(h.id ? p.title : p.description + ' ' + p.label)
    return {
      title: h.text, page: p.title, description: p.description, section, body,
      label, context, hay: label + ' ' + context + ' ' + normalize(body),
      kind: h.id ? 'heading' as const : 'page' as const,
      href: '/docs/' + p.slug + '/' + (h.id ? '#' + h.id : ''),
    }
  })
})

export function findHelp(input: string) {
  const query = normalize(input)
  const words = [...new Set(query.split(' ').filter(Boolean))]
  const ranked = []
  for (const e of entries) {
    if (!words.length && e.kind !== 'page') continue
    if (!words.every(w => e.hay.includes(w))) continue
    let score = e.label === query ? 145 : e.label.startsWith(query) ? 100 : e.label.includes(query) ? 80 : e.hay.includes(query) ? 45 : 0
    for (const w of words) score += e.label.includes(w) ? 12 : e.context.includes(w) ? 5 : 0
    if (e.kind === 'page') score += 6
    // Keep a section match more useful than dozens of hits for its parent title.
    if (e.kind === 'heading' && words.every(w => e.context.includes(w) && !e.label.includes(w))) score -= 55
    ranked.push({ e, score })
  }
  return ranked.sort((a, b) => b.score - a.score).slice(0, query ? 24 : 8).map(({ e }) => {
    let detail = e.kind === 'page' ? e.description || e.section : e.section + ' › ' + e.page
    const phrase = input.toLowerCase().trim()
    const body = e.body.toLowerCase()
    let pos = phrase ? body.indexOf(phrase) : -1
    if (pos < 0) {
      for (const w of words) {
        if (!e.label.includes(w) && body.includes(w)) { pos = body.indexOf(w); break }
      }
    }
    if (pos >= 0 && !e.label.includes(query)) {
      const start = Math.max(0, pos - 32)
      detail = (e.kind === 'heading' ? e.page + ' · ' : '') + (start ? '…' : '') + e.body.slice(start, pos + 105)
    }
    return { href: e.href, kind: e.kind, title: e.title, detail }
  })
}
