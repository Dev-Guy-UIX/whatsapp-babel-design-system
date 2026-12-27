/* Run against a started site: node scripts/check.mjs http://localhost:4320 */
import fs from 'node:fs'
import path from 'node:path'
import { components, site } from '../src/data/components.ts'
import { readable, visible } from '../src/data/readable.ts'
import { contrast, mapped } from '../src/tokens.ts'

const base = process.argv[2] ?? 'http://localhost:4320', root = path.resolve(import.meta.dirname, '..')
const problems = [], fail = (where, what) => problems.push(`${where}: ${what}`)
const get = async p => { const r = await fetch(base + p); return { status: r.status, type: r.headers.get('content-type') ?? '', text: await r.text() } }

/* 1. No component writes a color by hand. */
for (const file of fs.readdirSync(path.join(root, 'native')).filter(f => f.endsWith('.tsx'))) {
  const hex = fs.readFileSync(path.join(root, 'native', file), 'utf8').match(/#[0-9a-f]{3,8}\b/i); if (hex) fail(file, `writes ${hex[0]} by hand`)
}
/* People can read every color pair, in every theme and mode. */
for (const [list, need] of [[readable, 4.5], [visible, 3]]) for (const [label, ink, surface] of list) {
  const [a, b] = [ink, surface].map(code => mapped.find(t => t.code === code)?.values)
  if (!a || !b) { fail(label, 'uses a token that does not exist'); continue }
  for (const theme of Object.keys(a)) { const ratio = contrast(a[theme], b[theme]); if (ratio < need) fail(label, `has a contrast of ${ratio.toFixed(2)} in ${theme} and needs ${need}`) }
}
/* 2. Every page answers, with one title, one h1 and a description. Every link on it leads somewhere. */
const seen = new Map(), queue = ['/'], ids = new Map(), hashes = []
while (queue.length) {
  await Promise.all(queue.splice(0, 8).map(async p => {
    if (seen.has(p)) return; seen.set(p, null)
    const { status, type, text } = await get(p); seen.set(p, status)
    if (status !== 200) return fail(p, `answers ${status}`)
    if (!type.includes('html')) return
    if ((text.match(/<h1/g) ?? []).length !== 1) fail(p, 'needs exactly one h1')
    if (!/<title>[^<]{5,}<\/title>/.test(text)) fail(p, 'has no title')
    if (!/<meta name="description" content="[^"]{20,}/.test(text)) fail(p, 'has no description')
    if (!text.includes(`<link rel="canonical" href="${site}${p === '/' ? '' : p}"`)) fail(p, 'does not name its own address for search engines')
    if (/\bundefined\b|\[object Object\]|NaN/.test(text.replace(/<script[\s\S]*?<\/script>|<pre[\s\S]*?<\/pre>/g, '').replace(/<[^>]+>/g, ' ')) ) fail(p, 'shows undefined, NaN or [object Object]')
    ids.set(p, new Set([...text.matchAll(/\s(?:id|data-chat)="([^"]+)"/g)].map(m => m[1])))
    const body = text.replace(/<script[\s\S]*?<\/script>/g, '')
    for (const [, href] of body.matchAll(/<a\s[^>]*?href="(\/[^"]*|#[^"]*)"/g)) { const [to, hash] = href.replaceAll('&amp;', '&').split('#'); if (hash) hashes.push([p, to || p, hash]); if (to && !seen.has(to) && !queue.includes(to)) queue.push(to) }
  }))
}
for (const [from, to, hash] of hashes) if (!ids.get(to)?.has(hash)) fail(from, `links to #${hash} on ${to}, which is not there`)
/* 3. What an AI reads exists and agrees with the site. */
const llms = (await get('/llms.txt')).text
for (const c of components) { if (!llms.includes(`${site}/components/${c.slug}.md`)) fail('/llms.txt', `does not list ${c.name}`); const md = await get(`/components/${c.slug}.md`); if (md.status !== 200 || !md.text.startsWith('# ' + c.name)) fail(`/components/${c.slug}.md`, 'is missing or wrong') }
for (const p of ['/tokens.json', '/llms-full.txt', '/whatsapp-babel-native.zip', '/sitemap.xml', '/robots.txt', '/og.jpg']) { const r = await fetch(base + p); if (!r.ok) fail(p, `answers ${r.status}`) }
if (!Buffer.from(await (await fetch(base + '/whatsapp-babel-native.zip')).arrayBuffer()).includes('Permission is hereby granted')) fail('/whatsapp-babel-native.zip', 'has no license')
if ((await get('/nowhere')).status !== 404) fail('/nowhere', 'should answer 404')

console.log(problems.length ? `${problems.length} problems\n` + problems.join('\n') : `Checked ${seen.size} addresses and ${components.length} components. No problems.`)
process.exitCode = problems.length ? 1 : 0
