import { themes, type Theme } from '../native/tokens'

/** The same token names, pointing at CSS variables. The whole site changes theme without rendering anything again. */
export const webTheme = Object.fromEntries(
  Object.entries(themes.main.light).map(([group, tokens]) => [group, Object.fromEntries(Object.keys(tokens).map(name => [name, `var(--${group}-${name})`]))])
) as unknown as Theme
