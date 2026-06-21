import { useDroppable } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import type { TierItem as TierItemType } from '@/types'
import type { TierId } from '@/constants'
import { TierItem } from './TierItem'
import { TierLabel } from './TierLabel'
import { BORDERS, BG } from '@/ui/styles'

interface TierRowProps {
  tier: {
    id: TierId
    color: string
    items: TierItemType[]
  }
  onEdit: (item: TierItemType) => void
  onDelete: (id: number) => void
  editLabel: string
  deleteLabel: string
  isLast?: boolean
  editMode?: boolean
  customTierName?: string | undefined
  onTierNameChange?: ((tierId: TierId, newName: string) => void) | undefined
}

export const TierRow = ({
  tier,
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
  isLast,
  editMode = false,
  customTierName,
  onTierNameChange,
}: TierRowProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `tier-${tier.id}`,
  })

  return (
    <div
      ref={setNodeRef}
      className={`flex gap-0 transition-all ${!isLast ? `border-b ${BORDERS.primary}` : ''} ${
        isOver ? `${BG.active}` : ''
      }`}
    >
      {/* Tier Label */}
      <TierLabel
        tierId={tier.id}
        color={tier.color}
        customName={customTierName}
        onNameChange={onTierNameChange}
        editMode={editMode}
      />

      {/* Tier Items */}
      <div className="flex-1 p-4 min-h-24">
        <SortableContext items={tier.items.map((i) => i.id)} strategy={rectSortingStrategy}>
          <div className="flex flex-wrap items-start gap-3">
            {tier.items.map((item) => (
              <TierItem
                key={item.id}
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
                editLabel={editLabel}
                deleteLabel={deleteLabel}
                editMode={editMode}
              />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  )
}
