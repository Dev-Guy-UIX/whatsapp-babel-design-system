/* Reads the components and writes everything around them: props, tokens used, markdown, the skill, the zip.
   Nothing here repeats what the code already says, so the docs cannot fall behind it. */
import fs from 'node:fs'
import path from 'node:path'
import { crc32 } from 'node:zlib'
import { components, figmaFile, figmaLink, levels, site } from '../src/data/components.ts'

const root = path.resolve(import.meta.dirname, '..')
const read = name => fs.readFileSync(path.join(root, name), 'utf8')
const write = (name, data) => { const file = path.join(root, name); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, data) }
const tokens = JSON.parse(read('src/data/tokens.json')), facts = JSON.parse(read('src/data/facts.json'))
const colors = new Map(tokens.mapped.map(t => [t.code, t])), styles = new Map(tokens.type.map(t => [t.code, t])), shadows = new Map(tokens.shadow.map(t => [t.code, t]))

/* ---------- props, straight from the exported type ---------- */
function propsOf(source, name) {
  const defaults = Object.fromEntries([...(source.match(new RegExp(`function ${name}\\(\\{([^}]*)\\}`))?.[1] ?? '').matchAll(/(\w+)(?::\s*\w+)?\s*=\s*('[^']*'|\[\]|[\w.]+)/g)].map(m => [m[1], m[2]]))
  const lines = text => text?.replace(/; /g, '\n')
  const body = lines(source.match(new RegExp(`^export type ${name}Props = \\{ (.*) \\}$`, 'm'))?.[1])
    ?? source.match(new RegExp(`^export type ${name}Props = (?:NativeTextProps & )?\\{\\r?\\n([\\s\\S]*?)\\n\\}`, 'm'))?.[1]
    ?? lines(source.match(new RegExp(`function ${name}\\([^)]*?\\}: \\{([^}]*)\\}`))?.[1])
  if (!body) throw Error('No props found for ' + name)
  const out = []; let text = ''
  for (const line of body.split('\n').map(l => l.trim()).filter(Boolean)) {
    const comment = line.match(/^\/\*\* (.*) \*\/$/); if (comment) { text = comment[1]; continue }
    const prop = line.match(/^(\w+)(\?)?: (.*)$/); if (!prop) throw Error(`Cannot read a prop of ${name}: ${line}`)
    out.push({ name: prop[1], type: prop[3], required: !prop[2], default: defaults[prop[1]] ?? null, text }); text = ''
  }
  return out
}
function tokensOf(source, name) {
  const used = new Map(), add = (kind, code, figma, value) => used.set(`${kind}.${code}`, { kind, code, figma, value })
  for (const [, group, key] of source.matchAll(/theme\.(surface|text|icon|border|effect)\.(\w+)/g)) {
    const token = colors.get(`${group}.${key}`); if (!token) throw Error(`${name} uses theme.${group}.${key}, which does not exist`)
    add('color', token.code, 'Mapped / ' + token.name, token.values)
  }
  for (const [, , key] of source.matchAll(/("|'|type\.)(\w+)/g)) if (styles.has(key)) { const s = styles.get(key); add('type', key, s.name, `${s.fontSize}/${s.lineHeight}`) }
  for (const [, key] of source.matchAll(/shadow\.(\w+)/g)) if (shadows.has(key)) add('shadow', key, shadows.get(key).name, shadows.get(key).css)
  for (const [, key] of source.matchAll(/radius(?:\.|\[)(\w+)/g)) add('radius', key, `Alias / Border-Radius / ${key === 'round' ? 'Round' : key}`, null)
  for (const [, key] of source.matchAll(/space\[(\d+)\]/g)) add('space', key, `Brand / Number / Scale / ${key}`, null)
  return [...used.values()]
}

const files = fs.readdirSync(path.join(root, 'native')).filter(f => /\.tsx?$/.test(f)).sort()
const sources = Object.fromEntries(files.map(f => [f, read('native/' + f)]))
const docs = {}
for (const c of components) {
  const source = sources[c.file + '.tsx']; if (!source) throw Error(`${c.name} points to a file that does not exist`)
  docs[c.slug] = { source, props: propsOf(source, c.name), tokens: tokensOf(source, c.name), needs: [...source.matchAll(/from '\.\/([\w-]+)'/g)].map(m => m[1]).filter((v, i, a) => a.indexOf(v) === i) }
}
write('src/data/docs.json', JSON.stringify(docs))

/* ---------- plain text, for people who read code and for AI ---------- */
const table = rows => rows.map(r => `| ${r.map(x => String(x).replaceAll('|', '\\|')).join(' | ')} |`).join('\n')
const markdown = c => { const d = docs[c.slug]; return `# ${c.name}

${c.summary}

- Level: ${c.level}
- Figma: ${figmaLink(c.figma.node)} ("${c.figma.name}", ${c.figma.variants} variant${c.figma.variants > 1 ? 's' : ''})
- Source: ${site}/native/${c.file}.tsx
- Needs: ${d.needs.join(', ') || 'nothing else'}

## Use it

${c.use}

## Avoid

${c.avoid}
${c.finding ? `\n## Why it is like this\n\n${c.finding}\n` : ''}
## Example

\`\`\`tsx
${c.usage}
\`\`\`

## Props

${table([['Prop', 'Type', 'Default', 'What it does'], ['---', '---', '---', '---'], ...d.props.map(p => [p.name + (p.required ? ' (required)' : ''), '`' + p.type + '`', p.default ? '`' + p.default + '`' : '', p.text])])}

## Tokens

${d.tokens.filter(t => t.kind !== 'space').map(t => `- \`${t.kind === 'color' ? 'theme.' + t.code : t.kind + '.' + t.code}\` is ${t.figma} in Figma`).join('\n') || 'None of its own.'}

## Source

\`\`\`tsx
${d.source.trim()}
\`\`\`
` }
for (const c of components) write(`public/components/${c.slug}.md`, markdown(c))

const rules = `1. Read colors from \`useTheme()\`. Never write a hex value in a component.
2. The path of a color is always Brand, then Alias, then Mapped. Components only ever read Mapped.
3. Take sizes from \`space\`, \`radius\`, \`borderWidth\` and \`type\`. The step is the Figma name: \`space[400]\` is Number/Scale/400, which is 16.
4. A new kind of message is a new part inside \`Bubble\`, never a new bubble.
5. Keep the original one tap away wherever something was translated. Say doubt in words, not as a percentage.
6. Every pressable thing reaches 48 by 48 with \`hitSlop\` and has a \`role\` and a name.
7. Respect reduced motion with \`useReducedMotion()\`.
8. Look for an icon in \`IconName\` before drawing one. Icons sit on a 24 grid with a stroke of 1.5 to 2.`
const catalog = levels.map(l => `### ${l.title}\n\n${components.filter(c => c.level === l.id).map(c => `- [${c.name}](${site}/components/${c.slug}.md): ${c.summary}`).join('\n')}`).join('\n\n')
const about = `An independent design study by Ulrich UiX that adds translation to WhatsApp on Android. Not affiliated with WhatsApp or Meta.`

write('public/llms.txt', `# WhatsApp Babel Design System

> ${about} React Native components, design tokens and icons, generated from one Figma file.

Every component page has a plain markdown version: add \`.md\` to its address.

## Start here

- [Skill for coding agents](${site}/skill/SKILL.md): the rules, the token map and the catalog in one file
- [Design tokens](${site}/tokens.json): all ${facts.variables} Figma variables with their modes, in the W3C format
- [Everything in one file](${site}/llms-full.txt)
- [All React Native files](${site}/whatsapp-babel-native.zip)
- [Figma file](${figmaFile})
- [Source on GitHub, MIT License](https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system)

## Rules

${rules}

## Components

${catalog}
`)
write('public/llms-full.txt', `# WhatsApp Babel Design System\n\n> ${about}\n\n## Rules\n\n${rules}\n\n${components.map(c => markdown(c).replace(/^#/gm, '##')).join('\n---\n\n')}`)

const key = code => { const t = colors.get(code); if (!t) throw Error('Unknown token ' + code); return [`\`theme.${code}\``, t.name, t.values['main.light'], t.values['main.dark'], t.values['rose.light'], t.values['blue.light']] }
write('public/skill/SKILL.md', `---
name: whatsapp-babel-design-system
description: Build Android chat interfaces in React Native with the WhatsApp Babel design system. Use when creating or editing screens, message bubbles, translation or voice message UI, or when turning a frame of the WhatsApp Babel Figma file into code.
---

# WhatsApp Babel Design System

${about}

## Before you write anything

1. Find the component in the catalog below and read its page: \`${site}/components/<name>.md\`.
2. If you start from a Figma frame, match layers by name. Figma instance names map to the components in the catalog, and Figma variable names map to tokens (see below).
3. If the files are not in the project yet, download \`${site}/whatsapp-babel-native.zip\`. They need React Native 0.77 or later and \`react-native-svg\`.

## Rules

${rules}

## Token map

A Figma name like \`Surface/Primary/Default-outside-tag\` becomes \`theme.surface.primaryDefaultOutsideTag\`: the group first, then the rest in camel case. Spelling mistakes in Figma are corrected in code (Defult is Default, fried is Friend, Tetiary is Tertiary). The full list is in \`${site}/tokens.json\`.

${table([['Token', 'Figma', 'Light', 'Dark', 'Theme 2, light', 'Theme 3, light'], ['---', '---', '---', '---', '---', '---'], ...['surface.primaryMessageBubbleMeBg', 'surface.messageBubbleFriendBg', 'surface.primaryDefault', 'surface.outsideBg', 'surface.chatsBg', 'text.defaultMainText', 'text.defaultOtherMainSecondary', 'text.primaryDefault', 'icon.primaryBlue'].map(key)])}

## Catalog

${catalog}

## Check your work

- Switch \`ThemeProvider\` between \`brand="main"\` (green), \`brand="rose"\` (pink) and \`brand="blue"\`, and between \`mode="light"\` and \`mode="dark"\`. Nothing should keep its old color.
- Make the text twice as long. Nothing should be cut.
- Read the screen with TalkBack.
`)

/* ---------- raw files and one zip ---------- */
for (const [name, source] of Object.entries(sources)) write('public/native/' + name, source)
const doodle = fs.readFileSync(path.join(root, 'native/chat-doodle.png'))
write('public/native/chat-doodle.png', doodle)
const faces = fs.readdirSync(path.join(root, 'native/people')).map(f => ['people/' + f, fs.readFileSync(path.join(root, 'native/people', f))])
for (const [name, data] of faces) write('public/native/' + name, data)
const readme = `# WhatsApp Babel, React Native\n\n${about}\n\nNeeds React Native 0.77 or later and react-native-svg.\n\n    npm install react-native-svg\n\nPut this folder in your project, then:\n\n    import { ThemeProvider, ChatScreen } from './whatsapp-babel'\n\n    export default function App() {\n      return <ThemeProvider mode="light"><ChatScreen /></ThemeProvider>\n    }\n\nDocs: ${site}\nSource: https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system\nCase study: https://ulrich-uix.dev/projects/whatsapp-babel/\nFigma: ${figmaFile}\n\nMIT License, see LICENSE. It does not cover the WhatsApp name, logo or brand, or the chat wallpaper drawing (chat-doodle.png), which contains the WhatsApp logo, or the sample pictures in people/, which show people and brands.\n`
const entries = [['whatsapp-babel/README.md', readme], ['whatsapp-babel/LICENSE', read('LICENSE').replaceAll('\r\n', '\n')], ...Object.entries(sources).map(([n, s]) => ['whatsapp-babel/' + n, s]), ['whatsapp-babel/chat-doodle.png', doodle], ...faces.map(([n, d]) => ['whatsapp-babel/' + n, d]), ['whatsapp-babel/SKILL.md', read('public/skill/SKILL.md')]]
const u16 = n => Buffer.from([n & 255, n >> 8]), u32 = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n >>> 0); return b }
let offset = 0; const local = [], central = []
for (const [name, text] of entries) {
  const data = Buffer.from(text), label = Buffer.from(name), shared = Buffer.concat([u16(20), u16(0x800), u16(0), u16(0), u16(0x21), u32(crc32(data)), u32(data.length), u32(data.length), u16(label.length), u16(0)])
  const head = Buffer.concat([u32(0x04034b50), shared, label]); local.push(head, data)
  central.push(u32(0x02014b50), u16(20), shared, u16(0), u16(0), u16(0), u32(0), u32(offset), label); offset += head.length + data.length
}
const directory = Buffer.concat(central)
write('public/whatsapp-babel-native.zip', Buffer.concat([...local, directory, u32(0x06054b50), u16(0), u16(0), u16(entries.length), u16(entries.length), u32(directory.length), u32(offset), u16(0)]))

/* ---------- the site wears the same tokens ---------- */
const variable = code => '--' + code.replace('.', '-')
write('app/theme.css', ['main', 'rose', 'blue'].flatMap(brand => ['light', 'dark'].map(mode => `${brand === 'main' && mode === 'light' ? ':root,' : ''}[data-brand='${brand}'][data-mode='${mode}'] {${mode === 'dark' ? 'color-scheme:dark;' : 'color-scheme:light;'}${tokens.mapped.map(t => `${variable(t.code)}:${t.values[`${brand}.${mode}`]}`).join(';')}}`)).join('\n') + '\n')
console.log(`Documented ${components.length} components from ${files.length} files`)
