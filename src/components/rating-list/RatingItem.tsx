import { memo } from 'react'
import type { RatingItem as RatingItemType } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { ICON_BUTTON } from '@/ui/styles'

interface RatingItemProps {
  item: RatingItemType
  onEdit: () => void
  onDelete: () => void
}

export const RatingItem = memo(({ item, onEdit, onDelete }: RatingItemProps) => {
  const { t } = useTranslation()

  return (
    <div className="flex justify-between items-center">
      <div>
        <p className="text-gray-900 dark:text-gray-100">
          <strong className="font-bold text-lg">{item.name}</strong>
        </p>
        {item.description && (
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{item.description}</p>
        )}
        <p className="text-gray-700 dark:text-gray-300 font-medium">
          {t.list.display.ratingValue.replace('{rating}', String(item.rating))}
        </p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onEdit}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={t.common.actions.edit}
        >
          ✏️
        </button>
        <button
          onClick={onDelete}
          className={`text-2xl ${ICON_BUTTON.combined}`}
          title={t.common.actions.delete}
        >
          🗑️
        </button>
      </div>
    </div>
  )
})

RatingItem.displayName = 'RatingItem'
