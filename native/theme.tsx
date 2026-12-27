import { createContext, useContext, type ReactNode } from 'react'
import { themes, type Brand, type Mode, type Theme } from './tokens'

const ThemeContext = createContext<Theme>(themes.main.light)

type ThemeProviderProps = {
  /** The Alias mode in Figma: main is green, rose is Theme 2 (pink), blue is Theme 3. */
  brand?: Brand
  /** The Mapped mode in Figma. */
  mode?: Mode
  /** Any other object with the same token names. */
  theme?: Theme
  children: ReactNode
}

export function ThemeProvider({ brand = 'main', mode = 'light', theme, children }: ThemeProviderProps) {
  return <ThemeContext.Provider value={theme ?? themes[brand][mode]}>{children}</ThemeContext.Provider>
}

/** Mapped colors for the current theme. Components read these and nothing else. */
export const useTheme = () => useContext(ThemeContext)
