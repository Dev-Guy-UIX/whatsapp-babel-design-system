import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki'
import { Copy } from './copy'

let highlighter: Promise<Highlighter> | undefined
const theme = createCssVariablesTheme({ name: 'babel', variablePrefix: '--code-', variableDefaults: {} })
export async function highlight(code: string, lang: 'tsx' | 'bash' | 'json' | 'markdown' = 'tsx') {
  highlighter ??= createHighlighter({ themes: [theme], langs: ['tsx', 'bash', 'json', 'markdown'] })
  return (await highlighter).codeToHtml(code.trim(), { lang, theme: 'babel' })
}
export async function Code({ children, lang, title }: { children: string; lang?: 'tsx' | 'bash' | 'json' | 'markdown'; title?: string }) {
  return (
    <figure className="code">
      <figcaption><span>{title ?? lang ?? 'tsx'}</span><Copy text={children.trim()} /></figcaption>
      <div className="scroll" tabIndex={0} role="region" aria-label={title ?? 'Code'} dangerouslySetInnerHTML={{ __html: await highlight(children, lang) }} />
    </figure>
  )
}
