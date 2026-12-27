/* Turns the Figma export in figma/ into tokens, themes and icons.
   Nothing it writes is edited by hand: change Figma, export again, run this. */
import fs from 'node:fs'
import path from 'node:path'
import { movePath } from './svg-path.mjs'

const root = path.resolve(import.meta.dirname, '..')
const read = name => fs.readFileSync(path.join(root, 'figma', name), 'utf8')
const write = (name, text) => { const file = path.join(root, name); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }

/* Spelling in Figma stays as it is. Code gets the corrected word, and every token keeps its Figma name beside it. */
const SPELLING = [
  [/Defult/g, 'Default'], [/fried/g, 'friend'], [/frend/g, 'friend'], [/Tetiary/g, 'Tertiary'], [/tetiary/g, 'tertiary'], [/tirtiary/g, 'tertiary'],
  [/Disoery/g, 'Discovery'], [/Pool/g, 'Poll'], [/Loadi-Flash/g, 'Flash'], [/Cheveron/g, 'Chevron'], [/Dubble/g, 'double'], [/doubble/g, 'double'],
  [/explamation/g, 'exclamation'], [/Excamation/g, 'exclamation'], [/lcok/g, 'lock'], [/Padlog/g, 'Padlock'], [/Uplaod/g, 'upload'], [/smaart/g, 'smart'],
  [/shaps/g, 'shapes'], [/sqare/g, 'square'], [/Reight/g, 'right'], [/Pencile/g, 'Pencil'], [/buttom/g, 'bottom'], [/Lemom/g, 'Lemon'], [/Fussia/g, 'Fuchsia']
]
const spell = name => SPELLING.reduce((text, [from, to]) => text.replace(from, to), name)
const words = name => spell(name).replace(/[()]/g, ' ').split(/[^A-Za-z0-9]+/).filter(Boolean)
const camel = list => list.map((w, i) => { const x = /^[A-Z0-9]+$/.test(w) && w.length > 1 ? w.toLowerCase() : w[0].toLowerCase() + w.slice(1); return i ? x[0].toUpperCase() + x.slice(1) : x }).join('')
const kebab = name => words(name).map(w => w.toLowerCase()).join('-')

/* ---------- variables ---------- */
const MODES = { Brand: ['value'], Alias: ['main', 'rose', 'blue'], Mapped: ['light', 'dark'], Responsive: ['mobile'] }
const files = { Brand: 'brand.txt', Alias: 'alias.txt', Mapped: 'mapped.txt', Responsive: 'responsive.txt' }
const collections = {}
for (const [name, file] of Object.entries(files)) {
  collections[name] = new Map(read(file).trim().split('\n').map(line => {
    const at = line.indexOf('=')
    return [line.slice(0, at), line.slice(at + 1).split('~')]
  }))
}
/* A Figma alias only stores a name, so look it up in the collections it is allowed to read from, nearest first. */
const REACH = { Alias: ['Brand'], Mapped: ['Alias', 'Brand'], Responsive: ['Brand'] }
function follow(collection, name, modes) {
  const values = collections[collection].get(name)
  const raw = values[collection === 'Alias' ? Math.max(0, MODES.Alias.indexOf(modes.brand)) : collection === 'Mapped' && modes.mode === 'dark' ? 1 : 0] ?? values[0]
  const step = { collection, name }
  if (!raw.startsWith('>')) return { steps: [step], value: /^-?[\d.]+$/.test(raw) ? +raw : raw }
  const next = raw.slice(1), home = REACH[collection].find(c => collections[c].has(next))
  if (!home) throw Error(`${collection} ${name} points to ${next}, which does not exist`)
  const rest = follow(home, next, modes)
  return { steps: [step, ...rest.steps], value: rest.value }
}

const GROUPS = ['Surface', 'Text', 'Icon', 'Borders']
const themes = {}, tokenList = []
for (const brand of MODES.Alias) {
  themes[brand] = {}
  for (const mode of MODES.Mapped) {
    const theme = themes[brand][mode] = { surface: {}, text: {}, icon: {}, border: {}, effect: {} }
    for (const name of collections.Mapped.keys()) {
      const [group, ...rest] = name.split('/')
      const key = camel(words(rest.join('-')))
      const target = theme[{ Surface: 'surface', Text: 'text', Icon: 'icon', Borders: 'border', Effects: 'effect' }[group]]
      if (key in target) throw Error(`Two Mapped tokens would share the name ${group}.${key}`)
      target[key] = follow('Mapped', name, { brand, mode }).value
    }
  }
}
for (const name of collections.Mapped.keys()) {
  const [group, ...rest] = name.split('/')
  const code = `${{ Surface: 'surface', Text: 'text', Icon: 'icon', Borders: 'border', Effects: 'effect' }[group]}.${camel(words(rest.join('-')))}`
  const values = {}, chains = {}
  for (const brand of MODES.Alias) for (const mode of MODES.Mapped) { const f = follow('Mapped', name, { brand, mode }); values[`${brand}.${mode}`] = f.value; chains[`${brand}.${mode}`] = f.steps.slice(1).map(s => `${s.collection}:${s.name}`) }
  tokenList.push({ name, code, group: { Surface: 'surface', Text: 'text', Icon: 'icon', Borders: 'border', Effects: 'effect' }[group], values, chains })
}

/* ---------- styles ---------- */
const styles = JSON.parse(read('styles.json')), effects = JSON.parse(read('effects.json'))
const WEIGHT = { Regular: '400', Medium: '500', SemiBold: '600', Bold: '700', ExtraBold: '800' }
const type = {}, typeList = []
for (const line of styles.t) {
  const [name, font, size, lineHeight, spacing] = line.split('|')
  const parts = name.split('/').slice(1), weight = WEIGHT[font.replace('Roboto ', '')]
  const underline = parts[1].endsWith('-U'), code = camel(words(parts.join('-').replace(/^(\w+)-\1/, '$1').replace(/^Label-Label/, 'Label')))
  /* Labels are tracked in pixels, everything else as a percentage of the size. */
  const letterSpacing = +((parts[0] === 'Label' ? +spacing : +spacing * +size / 100).toFixed(3))
  const style = { fontFamily: 'Roboto', fontWeight: weight, fontSize: +size, lineHeight: +lineHeight, letterSpacing, ...(underline ? { textDecorationLine: 'underline' } : {}), ...(parts[0] === 'Label' ? { textTransform: 'uppercase' } : {}) }
  if (type[code]) throw Error('Two text styles share the name ' + code)
  type[code] = style; typeList.push({ name, code, ...style })
}
const px = n => +(+n).toFixed(2)
const shadow = {}, shadowList = []
for (const { n, e } of effects.e) {
  const code = camel(words(n.split('/')[1].replace('Bubble chat bubble', 'Bubble')))
  const css = e.map(line => { const [x, y, blur, spread, color] = line.trim().split(' '); return `${px(x)}px ${px(y)}px ${px(blur)}px ${px(spread)}px ${color}` }).join(', ')
  shadow[code] = css; shadowList.push({ name: n, code, css })
}
const gradients = effects.g.map(({ n, p }) => ({ name: n, code: camel(words(n.split('/').pop())), stops: p[0].s.map(s => { const [at, color, token] = s.split(' '); return { at: +at, color, token: token || null } }) }))

const pick = (prefix, collection = 'Alias') => Object.fromEntries([...collections[collection].keys()].filter(k => k.startsWith(prefix + '/')).map(k => [k.slice(prefix.length + 1).toLowerCase(), follow(collection, k, { brand: 'main', mode: 'light' }).value]).sort((a, b) => a[1] - b[1]))
const scale = pick('Number/Scale', 'Brand'), radius = pick('Border-Radius'), borderWidth = pick('Border-Width')
const json = value => JSON.stringify(value, null, 2).replace(/"([a-zA-Z_]\w*)":/g, '$1:').replace(/"/g, "'")

write('native/tokens.ts', `/* Generated from the Figma variables by scripts/generate.mjs. Do not edit by hand. */

/** Mapped colors, already resolved for each Alias theme (main, rose, blue) and mode (light, dark). */
export const themes = ${json(themes)} as const

export type Brand = keyof typeof themes
export type Mode = 'light' | 'dark'
type Loose<T> = { readonly [K in keyof T]: { readonly [N in keyof T[K]]: T[K][N] extends number ? number : string } }
export type Theme = Loose<(typeof themes)['main']['light']>

/** Brand / Number / Scale. The step is the Figma name: 100 is 4dp, 400 is 16dp. */
export const space = ${json(scale)} as const

/** Alias / Border-Radius. */
export const radius = ${json(radius)} as const

/** Alias / Border-Width. */
export const borderWidth = ${json(borderWidth)} as const

/** Figma text styles. Size and line height come from Responsive, family and weight from Alias. */
export const type = ${json(type)} as const

/** Figma effect styles, as React Native boxShadow strings (0.76 and later). */
export const shadow = ${json(shadow)} as const
`)

/* ---------- icons ---------- */
const svg = read('icons.svg')
const cells = Object.fromEntries(JSON.parse(read('icons-pos.json')).pos.split(' ').map(p => { const [id, x, y] = p.split(','); return [id, [+x, +y]] }))
const listed = JSON.parse(read('icons-list.json')).out.split('\n').map(l => { const [name, kind, id] = l.split('|'); return { name, kind, id } })
/* The sheet is laid out in fractions, the plugin reports whole numbers. These are the real row positions. */
const rowY = y => ({ 16: 16, 64: 64.3333, 113: 112.6667, 161: 161 })[y] ?? y
const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1]
const defs = Object.fromEntries([...svg.matchAll(/<path id="(stroke\d+_4147_32886)" d="([^"]+)"/g)].map(m => [m[1], m[2]]))
const num = v => +(+v).toFixed(3)
function element(tag, x, y, masked) {
  const kind = tag.match(/^<(\w+)/)[1]
  let d
  if (kind === 'path') d = attr(tag, 'd')
  else if (kind === 'use') d = defs[attr(tag, 'xlink:href').slice(1)]
  else if (kind === 'circle') { const cx = +attr(tag, 'cx'), cy = +attr(tag, 'cy'), r = +attr(tag, 'r'); d = `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` }
  else if (kind === 'rect') {
    const [rx, ry, w, h] = ['x', 'y', 'width', 'height'].map(k => +(attr(tag, k) || 0)), r = +(attr(tag, 'rx') || 0)
    d = r ? `M${rx + r} ${ry}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z` : `M${rx} ${ry}h${w}v${h}h${-w}Z`
  } else return null
  if (attr(tag, 'transform')) throw Error('Flatten the icons before exporting them: ' + tag)
  const out = { d: movePath(d, -x, -y) }
  const fill = attr(tag, 'fill'), stroke = attr(tag, 'stroke')
  if (fill && fill !== 'none') out.fill = /^(white|#fff)/i.test(fill) ? 'knockout' : 'color'
  if (stroke) { out.stroke = 'color'; out.width = num(attr(tag, 'stroke-width') || 1) }
  if (attr(tag, 'fill-rule') === 'evenodd') out.rule = 'evenodd'
  if (attr(tag, 'stroke-linecap')) out.cap = attr(tag, 'stroke-linecap')
  if (attr(tag, 'stroke-linejoin')) out.join = attr(tag, 'stroke-linejoin')
  if (masked) out.clip = movePath(masked, -x, -y)
  return out
}
const icons = [], sheet = svg.split(/(?=<g id="Name=)/).slice(1)
if (sheet.length !== listed.length) throw Error(`The sheet has ${sheet.length} icons, the list has ${listed.length}`)
sheet.forEach((chunk, i) => {
  const { name, kind, id } = listed[i], title = chunk.match(/^<g id="Name=([^,]+), Type=(\w+)/)
  if (title[1] !== name || title[2] !== kind) throw Error(`Icon order changed: ${title[1]} is not ${name}`)
  const [x, y] = cells[id], body = chunk.split('<defs>')[0], masks = {}, solid = {}
  const inner = body.replace(/<mask id="([^"]+)"[^>]*>([\s\S]*?)<\/mask>/g, (_, maskId, content) => { solid[maskId] = content.includes('<use'); masks[maskId] = [...content.matchAll(/<(?:path|use)\b[^>]*>/g)].map(m => attr(m[0], 'd') || defs[attr(m[0], 'xlink:href').slice(1)]); return '' })
  const parts = []
  for (const [tag] of inner.matchAll(/<(?:path|use|circle|rect)\b[^>]*>/g)) {
    const mask = attr(tag, 'mask')?.match(/#([^)]+)/)?.[1]
    /* A dot that is filled and then stroked on the inside in the same color is just a dot. */
    if (mask && solid[mask]) continue
    const part = element(tag, x, rowY(y), mask && masks[mask].join(''))
    if (part) parts.push(part)
  }
  if (!parts.length) throw Error('Nothing was drawn for ' + name)
  icons.push({ id: `${kebab(name)}-${kind.toLowerCase()}`, name, kind, node: id, parts })
})
const ids = new Set(icons.map(i => i.id)); if (ids.size !== icons.length) throw Error('Two icons share a name: ' + icons.map(i => i.id).filter((v, i, a) => a.indexOf(v) !== i))

write('native/icon-data.ts', `/* Generated from the Figma icon set by scripts/generate.mjs. Do not edit by hand. */
export type IconPart = { d: string; fill?: 'color' | 'knockout'; stroke?: 'color'; width?: number; rule?: 'evenodd'; cap?: 'round' | 'square'; join?: 'round' | 'bevel'; clip?: string }

const data = {
${icons.map(i => `  '${i.id}': ${JSON.stringify(i.parts)}`).join(',\n')}
} satisfies Record<string, IconPart[]>

export type IconName = keyof typeof data
export const iconData: Record<IconName, IconPart[]> = data
`)

/* ---------- facts for the site, the article and AI tools ---------- */
const sets = read('components.txt').trim().split('\n').map(line => { const [id, name, count, size, , , props] = line.split('|'); return { id, name, variants: count === 'single' ? 1 : parseInt(count), isSet: count !== 'single', size, props } })
const bubble = sets.find(s => s.name === 'Message-bubble')
const facts = {
  variables: Object.values(collections).reduce((n, c) => n + c.size, 0),
  brand: collections.Brand.size, alias: collections.Alias.size, mapped: collections.Mapped.size, responsive: collections.Responsive.size,
  icons: icons.length, iconNames: new Set(icons.map(i => i.name)).size, textStyles: typeList.length, shadows: shadowList.length,
  componentSets: sets.filter(s => s.isSet).length, bubbleVariants: bubble.variants,
  lowConfidenceVariants: JSON.parse(read('low.json')).low.length, bubbleTypes: Object.keys(effects.types).length
}
write('src/data/tokens.json', JSON.stringify({ mapped: tokenList, brand: [...collections.Brand].map(([name, [value]]) => ({ name, value })), alias: [...collections.Alias].map(([name, v]) => ({ name, main: v[0], rose: v[1] ?? v[0], blue: v[2] ?? v[0] })), responsive: [...collections.Responsive.keys()].map(name => ({ name, points: collections.Responsive.get(name)[0], value: follow('Responsive', name, {}).value })), type: typeList, shadow: shadowList, gradients }))
write('src/data/icons.json', JSON.stringify(icons.map(({ parts, ...i }) => i)))
write('src/data/facts.json', JSON.stringify(facts, null, 2))

/* The same tokens in the W3C design token format, for any tool that reads it. */
const nest = (target, name, value) => { const parts = name.split('/'); let at = target; parts.forEach((p, i) => { const key = p.replace(/[{}.$]/g, '-'); if (i === parts.length - 1) at[key] = { ...at[key], ...value }; else at = at[key] ??= {} }) }
const dtcg = { $description: 'WhatsApp Babel design tokens. An independent design study, not affiliated with WhatsApp or Meta.' }
for (const [collection, tokens] of Object.entries(collections)) for (const [name, raw] of tokens) {
  const f = follow(collection, name, { brand: 'main', mode: 'light' })
  const at = i => raw[i] === undefined ? undefined : raw[i].startsWith('>') ? `{${REACH[collection].find(c => collections[c].has(raw[i].slice(1)))}.${raw[i].slice(1).replaceAll('/', '.')}}` : raw[i]
  nest(dtcg, `${collection}/${name}`, { $type: typeof f.value === 'number' ? 'number' : String(f.value).startsWith('#') ? 'color' : 'string', $value: raw[0].startsWith('>') ? at(0) : f.value, ...(raw.length > 1 ? { $extensions: { 'dev.ulrich-uix.modes': Object.fromEntries(MODES[collection].map((m, i) => [m, at(i)])) } } : {}) })
}
write('public/tokens.json', JSON.stringify(dtcg, null, 1))
console.log('Generated', facts)
await import('./docs.mjs')
