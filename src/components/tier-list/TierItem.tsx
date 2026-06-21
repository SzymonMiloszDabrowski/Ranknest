import { memo } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { TierItem as TierItemType } from '@/types'
import { ICON_BUTTON, BORDERS, TEXT, SCALE } from '@/ui/styles'

interface TierItemProps {
  item: TierItemType
  onEdit: (item: TierItemType) => void
  onDelete: (id: number) => void
  editLabel: string
  deleteLabel: string
  editMode?: boolean
}

export const TierItem = memo(
  ({ item, onEdit, onDelete, editLabel, deleteLabel, editMode = false }: TierItemProps) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
      id: item.id,
    })

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    }

    return (
      <div
        ref={setNodeRef}
        style={style}
        className={`flex items-center gap-2 glass border ${BORDERS.primary} rounded-xl p-3 hover:${BORDERS.focus} hover:shadow-lg transition-all cursor-grab active:cursor-grabbing ${
          isDragging ? `opacity-50 shadow-2xl z-50 ${SCALE.md}` : ''
        }`}
        {...attributes}
        {...listeners}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            title={item.name}
            className="w-full h-full max-w-[120px] max-h-[120px] object-contain rounded-lg shadow-sm"
          />
        ) : (
          <p className={`flex-1 ${TEXT.primary} font-semibold text-sm truncate`} title={item.name}>
            {item.name}
          </p>
        )}

        {editMode && (
          <div className="flex gap-1 items-center flex-shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit(item)
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className={`text-sm ${ICON_BUTTON.combined} p-1`}
              title={editLabel}
            >
              ✏️
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(item.id)
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className={`text-sm ${ICON_BUTTON.combined} p-1`}
              title={deleteLabel}
            >
              🗑️
            </button>
          </div>
        )}
      </div>
    )
  }
)

TierItem.displayName = 'TierItem'
