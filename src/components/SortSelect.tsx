import type { SortBy } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { Select, Label } from '@/ui'
import type { SelectOption } from '@/ui'

interface SortSelectProps {
  value: SortBy
  onChange: (value: SortBy) => void
}

export const SortSelect = ({ value, onChange }: SortSelectProps) => {
  const { t } = useTranslation()

  const options: SelectOption[] = [
    { value: 'rating-desc', label: t.sort.options.ratingDesc },
    { value: 'rating-asc', label: t.sort.options.ratingAsc },
    { value: 'created-at-desc', label: t.sort.options.createdDesc },
    { value: 'created-at-asc', label: t.sort.options.createdAsc },
    { value: 'name-az', label: t.sort.options.nameAZ },
    { value: 'name-za', label: t.sort.options.nameZA },
  ]

  return (
    <div className="w-full">
      <Label>{t.sort.label}</Label>
      <Select
        options={options}
        value={value}
        onChange={(val) => onChange(val as SortBy)}
        placeholder={t.sort.label}
      />
    </div>
  )
}
