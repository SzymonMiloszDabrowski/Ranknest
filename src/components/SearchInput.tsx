import { useTranslation } from '@/hooks/useTranslation'
import { Input, Label } from '@/ui'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
}

export const SearchInput = ({ value, onChange }: SearchInputProps) => {
  const { t } = useTranslation()

  return (
    <div className="w-full sm:w-auto sm:min-w-64">
      <Label>{t.search.label}</Label>
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.search.placeholder}
      />
    </div>
  )
}
