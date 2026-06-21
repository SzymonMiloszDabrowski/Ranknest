import { useTheme } from '@/hooks/useTheme'
import { useTranslation } from '@/hooks/useTranslation'
import moonBlack from '@/assets/images/theme-toggler/moon-black.svg'
import moonWhite from '@/assets/images/theme-toggler/moon-white.svg'
import sunBlack from '@/assets/images/theme-toggler/sun-black.svg'
import sunWhite from '@/assets/images/theme-toggler/sun-white.svg'
import { ToggleSwitch } from '@/ui'

export const ThemeToggler = () => {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()

  return (
    <ToggleSwitch
      name="theme"
      legend={t.theme.selection}
      value={theme}
      onChange={setTheme}
      options={[
        {
          value: 'light',
          label: (
            <img
              src={theme === 'light' ? sunBlack : sunWhite}
              alt={t.theme.lightMode}
              className="w-5 h-5"
            />
          ),
        },
        {
          value: 'dark',
          label: (
            <img
              src={theme === 'dark' ? moonWhite : moonBlack}
              alt={t.theme.darkMode}
              className="w-5 h-5"
            />
          ),
        },
      ]}
    />
  )
}
