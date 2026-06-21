import { useRef } from 'react'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggler } from './ThemeToggler'
import { BackgroundSelector } from './BackgroundSelector'
import { useTranslation } from '@/hooks/useTranslation'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui/Dialog'
import { TRANSITION, SCALE, BORDERS, TEXT } from '@/ui/styles'

export const HamburgerMenu = () => {
  const dialogRef = useRef<DialogHandle>(null)
  const { t } = useTranslation()

  return (
    <div>
      {/* Hamburger Button */}
      <button
        onClick={() => dialogRef.current?.open()}
        className={`flex flex-col gap-1.5 p-3 ${TRANSITION} ${SCALE.hover.md} cursor-pointer`}
        aria-label={t.a11y.menuLabel}
      >
        <span className="block w-6 h-0.5 bg-gray-900 dark:bg-gray-100" />
        <span className="block w-6 h-0.5 bg-gray-900 dark:bg-gray-100" />
        <span className="block w-6 h-0.5 bg-gray-900 dark:bg-gray-100" />
      </button>

      <Dialog ref={dialogRef} title={t.a11y.menuLabel} className="overflow-visible">
        <div className={`border-b pb-4 mb-4 ${BORDERS.primary}`}>
          <p className={`text-xs font-bold ${TEXT.secondary} uppercase tracking-wide mb-2`}>
            {t.common.ui.language}
          </p>
          <LanguageSwitcher />
        </div>

        <div className={`border-b pb-4 mb-4 ${BORDERS.primary}`}>
          <p className={`text-xs font-bold ${TEXT.secondary} uppercase tracking-wide mb-2`}>
            {t.theme.selection}
          </p>
          <ThemeToggler />
        </div>

        <div>
          <p className={`text-xs font-bold ${TEXT.secondary} uppercase tracking-wide mb-2`}>
            {t.background.selection}
          </p>
          <BackgroundSelector />
        </div>
      </Dialog>
    </div>
  )
}
