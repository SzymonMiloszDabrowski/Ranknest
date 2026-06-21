import { useState, useRef, useCallback, useMemo } from 'react'
import type { RatingList, RatingItem } from '@/types'
import { DeleteItemDialog } from '@/components/dialogs'
import type { DeleteItemDialogHandle } from '@/components/dialogs'
import { SearchInput } from '@/components/SearchInput'
import { SortSelect } from '@/components/SortSelect'
import { RatingItemList, RatingAddItemDialog } from '@/components/rating-list'
import type { RatingAddItemDialogHandle } from '@/components/rating-list'
import { useItemsFilter } from '@/hooks/useItemsFilter'
import { useTranslation } from '@/hooks/useTranslation'
import { Button } from '@/ui'
import { GLASS, TEXT } from '@/ui/styles'

interface RatingListViewProps {
  list: RatingList
  onUpdateItems: (items: RatingItem[]) => void
  onBack: () => void
}

export const RatingListView = ({ list, onUpdateItems, onBack }: RatingListViewProps) => {
  const { searchQuery, setSearchQuery, sortBy, setSortBy, filteredAndSorted } = useItemsFilter(
    list.items
  )
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null)
  const { t } = useTranslation()

  const addItemDialogRef = useRef<RatingAddItemDialogHandle>(null)
  const deleteItemDialogRef = useRef<DeleteItemDialogHandle>(null)

  const maxId = useMemo(
    () => (list.items.length > 0 ? Math.max(...list.items.map((item) => item.id)) : 0),
    [list.items]
  )

  const handleAdd = useCallback(
    (newItem: RatingItem) => {
      onUpdateItems([...list.items, newItem])
    },
    [onUpdateItems, list.items]
  )

  const handleUpdate = useCallback(
    (updatedItem: RatingItem) => {
      onUpdateItems(list.items.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
    },
    [onUpdateItems, list.items]
  )

  const handleDelete = useCallback(
    (id: number) => {
      onUpdateItems(list.items.filter((item) => item.id !== id))
    },
    [onUpdateItems, list.items]
  )

  const handleDeleteItemDialogVisibility = useCallback((isVisible: boolean, id?: number) => {
    if (isVisible && id) {
      setDeletingItemId(id)
      deleteItemDialogRef.current?.open()
    }
  }, [])

  const handleConfirmDelete = useCallback(() => {
    if (deletingItemId !== null) {
      handleDelete(deletingItemId)
      setDeletingItemId(null)
    }
  }, [deletingItemId, handleDelete])

  return (
    <>
      <div className="flex items-center justify-between gap-2 mb-6">
        <Button variant="secondary" onClick={onBack}>
          ← {t.list.navigation.yourLists}
        </Button>
      </div>

      <RatingAddItemDialog
        ref={addItemDialogRef}
        listName={list.name}
        maxId={maxId}
        onAdd={handleAdd}
        onClose={() => addItemDialogRef.current?.close()}
      />

      <DeleteItemDialog ref={deleteItemDialogRef} onConfirm={handleConfirmDelete} />

      <section>
        <div className={`${GLASS.section} grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6`}>
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>
        <header
          className={`${GLASS.section} flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4`}
        >
          <h1
            className={`text-3xl font-bold ${TEXT.primary} flex items-center gap-3 drop-shadow-md`}
          >
            <span className="text-4xl">{list.emoji}</span>
            <span>{list.name}</span>
          </h1>
          <Button onClick={() => addItemDialogRef.current?.open()}>
            + {t.list.actions.addItem}
          </Button>
        </header>
        <RatingItemList
          items={filteredAndSorted}
          onUpdate={handleUpdate}
          onDelete={handleDeleteItemDialogVisibility}
        />
      </section>
    </>
  )
}
