// Refresh only the reference part of each hand-written Settings article.
// node scripts/settings.mjs /path/to/app-guide/beta/references/settings.md
import { readFileSync, writeFileSync } from 'node:fs'

const input = process.argv[2]
if (!input) throw Error('Pass the published Android settings.md for this edition.')
const source = readFileSync(input, 'utf8')
if (!source.startsWith('# AntiGem 3.0.0-beta.11 (beta, build 182)')) throw Error('Review build availability and labels before changing editions.')
const destinations = new Map(Object.entries({
  'About & help': '10-about',
  'Agents': '05-agents',
  'Appearance': '03-appearance',
  'Battery & background': '20-battery',
  'Chat & navigation': '12-chat-and-navigation',
  'Connections': '04-where-agents-run',
  'Data & recovery': '19-data-and-recovery',
  'Device tools': '14-device-tools',
  'Extensions': '17-extensions',
  'Home screen': '13-home-screen',
  'Jarvis': '15-jarvis',
  'Languages': '11-language',
  'Notifications & alerts': '21-notifications',
  'Privacy & analytics': '18-privacy',
  'Teams': '16-teams',
  'Terminal': '06-terminal',
}))
// Visibility follows the release's SettingsAvailability and the public navigation.
const excluded = /^(Developer options|Agents → DeepSeek Harness|Device tools → Android Development)( → |$)/
const marker = '<!-- release reference -->'
const sections = new Map()
const escape = str => str.replace(/([*_\[\]`~])/g, '\\$1').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replace('Antigravity, Claude Code, Codex, OpenCode and DeepSeek Harness', 'Antigravity, Claude Code, Codex and OpenCode')
  .replaceAll(' (globalPermissionGrants)', '')
  .replace('A .zip shared with you, from dsh-Go or a Codex pet', 'Import a compatible pet ZIP.')
  .replace('Account & CLI, MCP servers, skills & plugins, commands & permissions', 'Google account, CLI & updates, MCP servers, skills, plugins and command permissions')
let paths = 0, rows = 0
for (const block of source.split(/^## Settings → /m).slice(1)) {
  const [path, ...items] = block.trim().split('\n')
  const summary = items[0]?.startsWith('- ') ? '' : items.shift()
  if (excluded.test(path)) continue
  const [section, ...rest] = path.split(' → ')
  if (!destinations.has(section)) throw Error('Review new section ' + section)
  if (!sections.has(section)) sections.set(section, [])
  const out = sections.get(section)
  const simple = [], explained = []
  paths++
  for (const item of items) {
    if (!item.startsWith('- ')) continue
    const label = item.slice(2).replace(/ \(search terms: .*\)$/, '')
    if (label === 'DeepSeek Harness' || label === 'Get the chroot build') continue
    const [name, ...hint] = label.split(' — ')
    rows++
    // This guide limits REA to setup, health checks and tool availability.
    if (path.startsWith('Device tools → REA') && !['Setup files','Connect REA to your agent','Run health check'].includes(name)) {
      simple.push(escape(name))
      continue
    }
    if (hint.length) explained.push('- **' + escape(name) + '** — ' + escape(hint.join(' — ')))
    else simple.push(escape(name))
  }
  if (!rest.length && !explained.length && !simple.length) continue
  // Subpages may repeat names such as “Account” or “Plugins”. Always retain the parent.
  const prefix = rest.length === 0 ? 'On the main page' : rest.join(' → ')
  out.push((rest.length <= 1 ? '## ' : '### ') + prefix)
  if (summary && rest.length && !explained.length) out.push(escape(summary))
  if (simple.length) out.push('**On this screen** ' + simple.join(' · '))
  if (explained.length) out.push(explained.join('\n'))
}
const files = []
for (const [section, slug] of destinations) {
  const file = new URL('../src/content/docs/06-settings/' + slug + '.md', import.meta.url)
  const preface = readFileSync(file, 'utf8').split(marker)[0].trimEnd()
  if (!sections.get(section)?.length) throw Error('No entries for ' + section)
  files.push([file, [preface, marker, ...sections.get(section)].join('\n\n') + '\n'])
}
for (const [file, text] of files) writeFileSync(file, text)
console.log('Refreshed', files.length, 'articles from', paths, 'paths and', rows, 'indexed entries.')
