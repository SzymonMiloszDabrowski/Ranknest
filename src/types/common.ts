export type SortBy =
  | 'rating-asc'
  | 'rating-desc'
  | 'created-at-asc'
  | 'created-at-desc'
  | 'name-az'
  | 'name-za'

export type Theme = 'light' | 'dark'

export type BackgroundDarkTheme = 'violet-gradient' | 'midnight-gradient' | 'dark-solid'

export type BackgroundLightTheme = 'sunset-gradient' | 'lavender-gradient' | 'blue-solid'

export type BackgroundTheme = BackgroundDarkTheme | BackgroundLightTheme

export type Language = 'pl' | 'en' | 'es' | 'de' | 'fr' | 'it' | 'pt' | 'ua'

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'gray'

export type ToastVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'gray'

export type EmojiCategory = 'popular' | 'food' | 'activity' | 'objects' | 'symbols'

export type Translation = typeof import('@/constants/translations/pl').pl
