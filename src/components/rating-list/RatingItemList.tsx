import { useState, useCallback, memo } from 'react'
import type { RatingItem } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { RatingItem as RatingItemComponent } from './RatingItem'
import { RatingItemEditForm } from './RatingItemEditForm'

interface RatingItemListProps {
  items: RatingItem[]
  onUpdate: (item: RatingItem) => void
  onDelete: (isVisible: boolean, id?: number) => void
}

export const RatingItemList = memo(({ items, onUpdate, onDelete }: RatingItemListProps) => {
  const [editingId, setEditingId] = useState<number | null>(null)
  const { t } = useTranslation()

  const handleSave = useCallback(
    (item: RatingItem) => {
      onUpdate(item)
      setEditingId(null)
    },
    [onUpdate]
  )

  const handleCancel = useCallback(() => {
    setEditingId(null)
  }, [])

  if (items.length === 0) {
    return <p className="text-gray-700 dark:text-gray-300">{t.list.empty.noItems}</p>
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className={`glass p-5 rounded-2xl shadow-lg`}>
          {editingId === item.id ? (
            <RatingItemEditForm item={item} onSave={handleSave} onCancel={handleCancel} />
          ) : (
            <RatingItemComponent
              item={item}
              onEdit={() => setEditingId(item.id)}
              onDelete={() => onDelete(true, item.id)}
            />
          )}
        </li>
      ))}
    </ul>
  )
})
