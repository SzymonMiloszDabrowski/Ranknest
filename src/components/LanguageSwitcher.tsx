import { useTranslation } from '@/hooks/useTranslation'
import { Select } from '@/ui'
import type { SelectOption } from '@/ui'
import type { Language } from '@/types'

export const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useTranslation()

  const options: SelectOption[] = [
    { value: 'pl', label: '🇵🇱 Polski' },
    { value: 'en', label: '🇬🇧 English' },
    { value: 'es', label: '🇪🇸 Español' },
    { value: 'de', label: '🇩🇪 Deutsch' },
    { value: 'fr', label: '🇫🇷 Français' },
    { value: 'it', label: '🇮🇹 Italiano' },
    { value: 'pt', label: '🇵🇹 Português' },
    { value: 'ua', label: '🇺🇦 Українська' },
  ]

  return (
    <Select
      options={options}
      value={language}
      onChange={(val) => setLanguage(val as Language)}
      placeholder={t.common.ui.language}
    />
  )
}
