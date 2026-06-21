/**
 * Reusable UI component class combinations
 * Keeps styling consistent across the application
 */

// Universal transition for all interactive elements
export const TRANSITION = 'transition-all duration-300' as const

// Scale animations - universal for any state
export const SCALE = {
  sm: 'scale-105',
  md: 'scale-110',
  lg: 'scale-125',
  hover: {
    sm: 'hover:scale-105',
    md: 'hover:scale-110',
    lg: 'hover:scale-125',
  },
} as const

// Common button/emoji button styles
export const ICON_BUTTON = {
  base: 'cursor-pointer transition-transform duration-200',
  hover: SCALE.hover.lg,
  combined: `cursor-pointer ${SCALE.hover.lg} transition-transform duration-200`,
} as const

// Glass effect variations
export const GLASS = {
  base: 'glass',
  strong: 'glass-strong',
  hover: 'hover:shadow-lg',
  section: 'p-6 glass rounded-2xl shadow-lg',
} as const

// Standard focus ring
export const FOCUS_RING = 'focus:outline-none focus:ring-2 focus:ring-blue-400/50' as const

// Border colors - unified across application
export const BORDERS = {
  primary: 'border-white/30 dark:border-gray-500/40', // Main borders for tier items, rows
  interactive: 'border-gray-300 dark:border-gray-600', // For inputs, buttons
  focus: 'border-blue-400 dark:border-blue-500', // For focused/hovered elements
  drag: 'border-blue-500', // For drag operations
} as const

// Text colors - unified typography colors
export const TEXT = {
  primary: 'text-gray-900 dark:text-gray-100', // Main text
  secondary: 'text-gray-600 dark:text-gray-400', // Secondary/muted text
  tertiary: 'text-gray-500 dark:text-gray-500', // Placeholder, disabled text
  error: 'text-red-600 dark:text-red-400', // Error messages
  success: 'text-green-600 dark:text-green-400', // Success messages
  link: 'text-blue-600 dark:text-blue-400', // Links
} as const

// Background colors - common backgrounds
export const BG = {
  glass: 'bg-gray-200/50 dark:bg-gray-700/50', // Glass effect base
  overlay: 'bg-gray-100 dark:bg-gray-800', // Overlays, cards
  hover: 'bg-blue-50/50 dark:bg-blue-900/20', // Hover states
  active: 'bg-blue-400/10', // Active/selected states
} as const

// File button colors
export const FILE_BUTTON = {
  bg: 'file:bg-blue-50 dark:file:bg-blue-900',
  text: 'file:text-blue-700 dark:file:text-blue-100',
  hover: 'hover:file:bg-blue-100',
} as const
