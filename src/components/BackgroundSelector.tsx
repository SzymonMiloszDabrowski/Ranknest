import { useTheme } from '@/hooks/useTheme'
import { useTranslation } from '@/hooks/useTranslation'
import type { BackgroundTheme } from '@/types'
import { TRANSITION, SCALE, BORDERS } from '@/ui/styles'
import { DARK_BACKGROUNDS, LIGHT_BACKGROUNDS } from '@/constants'

export const BackgroundSelector = () => {
  const { theme, background, setBackground } = useTheme()
  const { t } = useTranslation()

  // Filter backgrounds based on current theme
  const availableBackgrounds = theme === 'dark' ? DARK_BACKGROUNDS : LIGHT_BACKGROUNDS

  const handleSelect = (background: BackgroundTheme) => {
    setBackground(background)
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-2">
        {availableBackgrounds.map((bg) => (
          <button
            key={bg}
            onClick={() => handleSelect(bg)}
            className={`relative h-12 rounded-lg border ${BORDERS.primary} cursor-pointer ${TRANSITION} ${SCALE.hover.sm} overflow-hidden ${
              background === bg ? 'ring-2 ring-gray-900 dark:ring-gray-100 ring-offset-2' : ''
            }`}
            aria-label={t.background[bg]}
            title={t.background[bg]}
          >
            <div className={`absolute inset-0 bg-${bg}`} />
            {background === bg && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-2xl drop-shadow-lg">✓</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
