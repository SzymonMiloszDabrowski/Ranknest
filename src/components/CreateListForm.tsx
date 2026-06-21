import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from '@/hooks/useTranslation'
import { useValidation } from '@/hooks/useValidation'
import { Input, Button, Select, Label, EmojiPicker, TierSelector, TierNamesEditor } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import type { ListType } from '@/types'
import { TIERS, type TierId } from '@/constants'

interface CreateListFormProps {
  onCreate: (
    name: string,
    type: ListType,
    emoji: string,
    availableTiers?: TierId[],
    customTierNames?: Partial<Record<TierId, string>>
  ) => void
}

export const CreateListForm = ({ onCreate }: CreateListFormProps) => {
  const [listName, setListName] = useState('')
  const [listEmoji, setListEmoji] = useState('📝')
  const [listType, setListType] = useState<ListType>('rating')
  const [selectedTiers, setSelectedTiers] = useState<TierId[]>(TIERS.map((t) => t.id))
  const [customTierNames, setCustomTierNames] = useState<Partial<Record<TierId, string>>>({})
  const [showTierNamesEditor, setShowTierNamesEditor] = useState(false)
  const { t } = useTranslation()
  const { errors, validateListName, clearError } = useValidation()

  const handleTierSelectionChange = (newSelectedTiers: TierId[]) => {
    setSelectedTiers(newSelectedTiers)

    // Clean up custom names for deselected tiers
    const updatedCustomNames = { ...customTierNames }
    Object.keys(updatedCustomNames).forEach((tierId) => {
      if (!newSelectedTiers.includes(tierId as TierId)) {
        delete updatedCustomNames[tierId as TierId]
      }
    })
    setCustomTierNames(updatedCustomNames)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const isValid = validateListName(listName)
    if (!isValid) {
      return
    }

    const availableTiers = listType === 'tier' ? selectedTiers : undefined
    const tierNames =
      listType === 'tier' && Object.keys(customTierNames).length > 0 ? customTierNames : undefined
    onCreate(listName.trim(), listType, listEmoji, availableTiers, tierNames)
    setListName('')
    setListEmoji('📝')
    setSelectedTiers(TIERS.map((t) => t.id))
    setCustomTierNames({})
    setShowTierNamesEditor(false)
    clearError('listName')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <EmojiPicker value={listEmoji} onChange={setListEmoji} label={t.form.labels.emoji} />
      </div>

      <div className="mb-4">
        <Label>{t.form.labels.listNameWithColon}</Label>
        <Input
          type="text"
          value={listName}
          onChange={(e) => {
            setListName(e.target.value)
            clearError('listName')
          }}
          autoFocus
        />
        <ErrorMessage message={errors['listName'] ?? null} />
      </div>

      <div className="mb-4">
        <Label>{t.form.labels.listTypeWithColon}</Label>
        <Select
          options={[
            { value: 'rating', label: t.form.listType.rating },
            { value: 'tier', label: t.form.listType.tier },
          ]}
          value={listType}
          onChange={(val) => {
            setListType(val as ListType)
            setShowTierNamesEditor(false)
          }}
          placeholder={t.form.labels.listTypeWithColon}
        />
      </div>

      {listType === 'tier' && (
        <>
          <div className="mb-4">
            <Label>Wybierz tiery:</Label>
            <TierSelector selectedTiers={selectedTiers} onChange={handleTierSelectionChange} />
          </div>

          <div className="mb-4">
            <button
              type="button"
              onClick={() => setShowTierNamesEditor(!showTierNamesEditor)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              {showTierNamesEditor ? '▼' : '▶'} Dostosuj nazwy tierów (opcjonalne)
            </button>
          </div>

          {showTierNamesEditor && (
            <div className="mb-4">
              <TierNamesEditor
                selectedTiers={selectedTiers}
                customTierNames={customTierNames}
                onChange={setCustomTierNames}
              />
            </div>
          )}
        </>
      )}

      <Button type="submit">{t.list.actions.createList}</Button>
    </form>
  )
}
