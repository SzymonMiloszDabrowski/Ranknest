import { createContext, useState, useLayoutEffect, useEffect, useMemo, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Theme, BackgroundTheme } from '@/types'
import {
  DEFAULT_THEME,
  DARK_BACKGROUNDS,
  LIGHT_BACKGROUNDS,
  ALL_BACKGROUNDS,
  BACKGROUND_CSS_CLASSES,
  DEFAULT_DARK_BACKGROUND,
  DEFAULT_LIGHT_BACKGROUND,
} from '@/constants'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  background: BackgroundTheme
  setBackground: (background: BackgroundTheme) => void
}

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext<ThemeContextType | null>(null)

interface ThemeProviderProps {
  children: ReactNode
}

const getInitialTheme = (): Theme => {
  // Check localStorage first
  const savedTheme = localStorage.getItem('theme') as Theme | null
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme

  // Check system preference
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'

  return DEFAULT_THEME as Theme
}

const getInitialBackground = (): BackgroundTheme => {
  const savedBackground = localStorage.getItem('background') as BackgroundTheme | null
  if (savedBackground && ALL_BACKGROUNDS.includes(savedBackground)) {
    return savedBackground
  }
  return getInitialTheme() === 'dark' ? DEFAULT_DARK_BACKGROUND : DEFAULT_LIGHT_BACKGROUND
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)
  const [background, setBackgroundState] = useState<BackgroundTheme>(getInitialBackground)

  // Use useLayoutEffect to apply theme before paint
  useLayoutEffect(() => {
    const root = document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  // Apply background class
  useLayoutEffect(() => {
    const body = document.body

    // Remove all background classes
    body.classList.remove(...BACKGROUND_CSS_CLASSES)

    // Add selected background class
    body.classList.add(`bg-${background}`)

    localStorage.setItem('background', background)
  }, [background])

  // Auto-switch background when theme changes if current background is incompatible
  useEffect(() => {
    const availableBackgrounds = theme === 'dark' ? DARK_BACKGROUNDS : LIGHT_BACKGROUNDS

    // Check if current background is compatible with the new theme
    if (!(availableBackgrounds as readonly BackgroundTheme[]).includes(background)) {
      // Switch to default background for the new theme
      const defaultBackground =
        theme === 'dark' ? DEFAULT_DARK_BACKGROUND : DEFAULT_LIGHT_BACKGROUND
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBackgroundState(defaultBackground)
    }
  }, [theme, background])

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  const setBackground = useCallback((background: BackgroundTheme) => {
    setBackgroundState(background)
  }, [])

  const value = useMemo<ThemeContextType>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      background,
      setBackground,
    }),
    [theme, background, setTheme, toggleTheme, setBackground]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
