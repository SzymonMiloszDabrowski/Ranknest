import type { BackgroundDarkTheme, BackgroundLightTheme, BackgroundTheme } from '@/types'

export const DARK_BACKGROUNDS: BackgroundDarkTheme[] = [
  'violet-gradient',
  'midnight-gradient',
  'dark-solid',
]
export const LIGHT_BACKGROUNDS: BackgroundLightTheme[] = [
  'sunset-gradient',
  'lavender-gradient',
  'blue-solid',
]
export const ALL_BACKGROUNDS: BackgroundTheme[] = [...DARK_BACKGROUNDS, ...LIGHT_BACKGROUNDS]

export const BACKGROUND_CSS_CLASSES = ALL_BACKGROUNDS.map((bg) => `bg-${bg}`)

export const DEFAULT_DARK_BACKGROUND: BackgroundTheme = 'violet-gradient'
export const DEFAULT_LIGHT_BACKGROUND: BackgroundTheme = 'sunset-gradient'
