import { components, levels } from './data/components'

export type NavGroup = { title: string; links: { href: string; label: string; text?: string; chip?: string }[] }
export const nav: NavGroup[] = [
  { title: 'Start', links: [
    { href: '/', label: 'Overview' },
    { href: '/components', label: 'All components', text: 'Everything, working on one page' },
    { href: '/try', label: 'Try Babel', text: 'Eight chats to play through, prototype, scenarios, demo', chip: 'New' },
    { href: '/develop', label: 'For developers', text: 'Install, hand off, tokens to code, naming' },
    { href: '/ai', label: 'For AI', text: 'Skill, llms.txt, prompts, markdown, Figma MCP' },
    { href: '/research', label: 'From research to parts', text: 'Findings and the components they shaped' }
  ] },
  { title: 'Foundations', links: [
    { href: '/foundations/tokens', label: 'Tokens', text: 'Brand, Alias, Mapped, Responsive collections' },
    { href: '/foundations/color', label: 'Color', text: 'Palettes, surfaces, themes, dark mode, contrast' },
    { href: '/foundations/type', label: 'Type', text: 'Roboto, text styles, sizes' },
    { href: '/foundations/shape', label: 'Shape and depth', text: 'Radius, spacing, shadows, gradients' },
    { href: '/foundations/icons', label: 'Icons', text: 'Icon library, grid, copy SVG' },
    { href: '/foundations/motion', label: 'Motion', text: 'Durations, easing, reduced motion' }
  ] },
  ...levels.map(level => ({ title: level.title, links: components.filter(c => c.level === level.id).map(c => ({ href: `/components/${c.slug}`, label: c.name, text: c.summary })) }))
]
