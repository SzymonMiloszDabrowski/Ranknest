import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  pointerWithin,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import type { TierItem } from '@/types'
import { TIERS, type TierId } from '@/constants'
import { useTranslation } from '@/hooks/useTranslation'
import { TierRow } from './TierRow'
import { TierItem as TierItemComponent } from './TierItem'
import { BG, BORDERS, TEXT } from '@/ui/styles'

const UNTIERED_DROPPABLE_ID = 'tier-untiered'

interface TierDndContainerProps {
  items: TierItem[]
  onMoveItem: (itemId: number, newTier: TierId | null) => void
  onReorderItems: (reorderedItems: TierItem[]) => void
  onEdit: (item: TierItem) => void
  onDelete: (id: number) => void
  editLabel: string
  deleteLabel: string
  searchQuery: string
  editMode?: boolean
  availableTiers?: TierId[] | undefined
  customTierNames?: Partial<Record<TierId, string>> | undefined
  onTierNameChange?: ((tierId: TierId, newName: string) => void) | undefined
}

// Returns the item's tier (TierId or null). Returns undefined when item not found.
const findTierForItem = (items: TierItem[], itemId: number): TierId | null | undefined => {
  const item = items.find((i) => i.id === itemId)
  if (!item) return undefined
  return item.tier
}

// Returns the destination tier from a droppable/sortable id.
// Returns TierId for a tier container, null for untiered container, undefined if not a tier container.
const getTierDestination = (id: string | number): TierId | null | undefined => {
  if (id === UNTIERED_DROPPABLE_ID) return null
  if (typeof id === 'string' && id.startsWith('tier-')) {
    const tierId = id.replace('tier-', '') as TierId
    return TIERS.some((t) => t.id === tierId) ? tierId : undefined
  }
  return undefined
}

interface UntieredSectionProps {
  items: TierItem[]
  onEdit: (item: TierItem) => void
  onDelete: (id: number) => void
  editLabel: string
  deleteLabel: string
  editMode: boolean
}

const UntieredSection = ({
  items,
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
  editMode,
}: UntieredSectionProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: UNTIERED_DROPPABLE_ID })
  const { t } = useTranslation()

  return (
    <div
      ref={setNodeRef}
      className={`mt-4 glass rounded-2xl shadow-xl transition-all p-4 min-h-20 ${isOver ? BG.active : ''}`}
    >
      <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
        {items.length === 0 ? (
          <div
            className={`flex items-center justify-center gap-2 min-h-16 select-none pointer-events-none`}
          >
            <span className={`text-2xl opacity-50`}>⬇️</span>
            <p className={`${TEXT.secondary} text-sm text-center`}>
              {t.tierList.untieredPlaceholder}
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap items-start gap-3">
            {items.map((item) => (
              <TierItemComponent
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
        )}
      </SortableContext>
    </div>
  )
}

export const TierDndContainer = ({
  items,
  onMoveItem,
  onReorderItems,
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
  searchQuery,
  editMode = false,
  availableTiers,
  customTierNames,
  onTierNameChange,
}: TierDndContainerProps) => {
  const [activeItem, setActiveItem] = useState<TierItem | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const displayTiers = availableTiers ? TIERS.filter((t) => availableTiers.includes(t.id)) : TIERS

  const itemsByTier = displayTiers.map((tier) => ({
    ...tier,
    items: filteredItems
      .filter((item) => item.tier === tier.id)
      .sort((a, b) => a.priority - b.priority),
  }))

  const untieredItems = filteredItems
    .filter((item) => item.tier === null)
    .sort((a, b) => a.priority - b.priority)

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const item = items.find((i) => i.id === active.id)
    if (item) {
      setActiveItem(item)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event

    if (!over) return

    const activeId = active.id as number
    const overId = over.id

    let destinationTier: TierId | null | undefined

    const destFromId = getTierDestination(overId)
    if (destFromId !== undefined) {
      destinationTier = destFromId
    } else {
      const overItem = items.find((i) => i.id === overId)
      if (overItem) {
        destinationTier = overItem.tier
      }
    }

    if (destinationTier === undefined) return

    const sourceTier = findTierForItem(items, activeId)
    if (sourceTier === undefined) return

    if (sourceTier !== destinationTier) {
      onMoveItem(activeId, destinationTier)
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveItem(null)

    if (!over) return

    const activeId = active.id as number
    const overId = over.id

    let destinationTier: TierId | null | undefined
    let overItemId: number | null = null

    const destFromId = getTierDestination(overId)
    if (destFromId !== undefined) {
      destinationTier = destFromId
    } else {
      const overItem = items.find((i) => i.id === overId)
      if (overItem) {
        destinationTier = overItem.tier
        overItemId = overItem.id
      }
    }

    if (destinationTier === undefined) return

    const sourceTier = findTierForItem(items, activeId)
    if (sourceTier === undefined) return

    if (sourceTier !== destinationTier) {
      // Moving to a different tier (or to/from untiered)
      const updatedItems = items.map((item) => {
        if (item.id === activeId) {
          if (destinationTier === null) {
            // Moving to untiered
            const maxPriority = items.filter((i) => i.tier === null && i.id !== activeId).length
            return { ...item, tier: null, priority: maxPriority }
          }
          const itemsInDestTier = items.filter(
            (i) => i.tier === destinationTier && i.id !== activeId
          )
          const maxPriority =
            itemsInDestTier.length > 0 ? Math.max(...itemsInDestTier.map((i) => i.priority)) : -1
          return { ...item, tier: destinationTier, priority: maxPriority + 1 }
        }
        return item
      })
      onReorderItems(updatedItems)
    } else if (overItemId !== null && overItemId !== activeId) {
      // Reordering within the same tier (or within untiered)
      const currentActiveItem = items.find((i) => i.id === activeId)
      const overItem = items.find((i) => i.id === overItemId)

      if (currentActiveItem && overItem) {
        const tierItems = items
          .filter((i) => i.tier === sourceTier)
          .sort((a, b) => a.priority - b.priority)

        const oldIndex = tierItems.findIndex((i) => i.id === activeId)
        const newIndex = tierItems.findIndex((i) => i.id === overItemId)

        const reordered = [...tierItems]
        const [removed] = reordered.splice(oldIndex, 1)
        if (!removed) return
        reordered.splice(newIndex, 0, removed)

        const updatedItems = items.map((item) => {
          if (item.tier === sourceTier) {
            const newPosition = reordered.findIndex((i) => i.id === item.id)
            return { ...item, priority: newPosition }
          }
          return item
        })

        onReorderItems(updatedItems)
      }
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="glass rounded-2xl overflow-hidden shadow-xl">
        {itemsByTier.map((tier, index) => (
          <TierRow
            key={tier.id}
            tier={tier}
            onEdit={onEdit}
            onDelete={onDelete}
            editLabel={editLabel}
            deleteLabel={deleteLabel}
            isLast={index === itemsByTier.length - 1}
            editMode={editMode}
            customTierName={customTierNames?.[tier.id]}
            onTierNameChange={onTierNameChange}
          />
        ))}
      </div>

      <UntieredSection
        items={untieredItems}
        onEdit={onEdit}
        onDelete={onDelete}
        editLabel={editLabel}
        deleteLabel={deleteLabel}
        editMode={editMode}
      />

      <DragOverlay>
        {activeItem ? (
          <div
            className={`${BG.glass} border-2 ${BORDERS.drag} rounded-lg p-3 shadow-xl cursor-grabbing`}
          >
            <p className={`${TEXT.primary} font-medium text-sm truncate`}>{activeItem.name}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
