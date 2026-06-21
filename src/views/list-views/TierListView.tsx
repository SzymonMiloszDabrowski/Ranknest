import { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { toPng } from 'html-to-image'
import type { TierList, TierItem } from '@/types'
import type { TierId } from '@/constants'
import { DeleteItemDialog } from '@/components/dialogs'
import type { DeleteItemDialogHandle } from '@/components/dialogs'
import { TierDndContainer, TierAddItemDialog, TierEditItemDialog } from '@/components/tier-list'
import type { TierAddItemDialogHandle, TierEditItemDialogHandle } from '@/components/tier-list'
import { SearchInput } from '@/components/SearchInput'
import { useTranslation } from '@/hooks/useTranslation'
import { useTheme } from '@/hooks/useTheme'
import { Button } from '@/ui'
import { GLASS, TEXT, TRANSITION } from '@/ui/styles'

interface TierListViewProps {
  list: TierList
  onUpdateItems: (items: TierItem[]) => void
  onUpdateTierListCustomNames: (
    listId: number,
    customTierNames: Partial<Record<TierId, string>>
  ) => void
  onBack: () => void
}

export const TierListView = ({
  list,
  onUpdateItems,
  onUpdateTierListCustomNames,
  onBack,
}: TierListViewProps) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null)
  const [editingItem, setEditingItem] = useState<TierItem | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [isPresentationMode, setIsPresentationMode] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const { t } = useTranslation()
  const { theme } = useTheme()

  const addItemDialogRef = useRef<TierAddItemDialogHandle>(null)
  const editItemDialogRef = useRef<TierEditItemDialogHandle>(null)
  const deleteItemDialogRef = useRef<DeleteItemDialogHandle>(null)
  const normalDndRef = useRef<HTMLDivElement>(null)
  const presentationContentRef = useRef<HTMLDivElement>(null)

  const maxId = useMemo(
    () => (list.items.length > 0 ? Math.max(...list.items.map((item) => item.id)) : 0),
    [list.items]
  )

  const handleAdd = useCallback(
    (newItem: TierItem) => {
      if (newItem.tier === null) {
        // Untiered: append at the end of untiered items
        const untieredCount = list.items.filter((item) => item.tier === null).length
        const itemWithPriority = { ...newItem, priority: untieredCount }
        onUpdateItems([...list.items, itemWithPriority])
        return
      }
      // Calculate highest priority in the new item's tier
      const itemsInTier = list.items.filter((item) => item.tier === newItem.tier)
      const maxPriority =
        itemsInTier.length > 0 ? Math.max(...itemsInTier.map((item) => item.priority)) : -1

      const itemWithPriority = { ...newItem, priority: maxPriority + 1 }
      onUpdateItems([...list.items, itemWithPriority])
    },
    [onUpdateItems, list.items]
  )

  const handleDelete = useCallback(
    (id: number) => {
      onUpdateItems(list.items.filter((item) => item.id !== id))
    },
    [onUpdateItems, list.items]
  )

  const handleUpdateItem = useCallback(
    (updatedItem: TierItem) => {
      onUpdateItems(list.items.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
    },
    [onUpdateItems, list.items]
  )

  const handleMoveItem = useCallback(
    (itemId: number, newTier: TierId | null) => {
      onUpdateItems(
        list.items.map((item) => (item.id === itemId ? { ...item, tier: newTier } : item))
      )
    },
    [onUpdateItems, list.items]
  )

  const handleReorderItems = useCallback(
    (reorderedItems: TierItem[]) => {
      onUpdateItems(reorderedItems)
    },
    [onUpdateItems]
  )

  const handleDeleteItemDialogVisibility = useCallback((isVisible: boolean, id?: number) => {
    if (isVisible && id) {
      setDeletingItemId(id)
      deleteItemDialogRef.current?.open()
    }
  }, [])

  const handleEditItemDialogVisibility = useCallback((isVisible: boolean, item?: TierItem) => {
    if (isVisible && item) {
      setEditingItem(item)
      editItemDialogRef.current?.open()
    } else {
      setEditingItem(null)
      editItemDialogRef.current?.close()
    }
  }, [])

  const handleConfirmDelete = useCallback(() => {
    if (deletingItemId !== null) {
      handleDelete(deletingItemId)
      setDeletingItemId(null)
    }
  }, [deletingItemId, handleDelete])

  const handleTierNameChange = useCallback(
    (tierId: TierId, newName: string) => {
      const updatedCustomNames = { ...list.customTierNames }
      if (newName === '' || newName === tierId) {
        // Remove custom name if set back to default
        delete updatedCustomNames[tierId]
      } else {
        updatedCustomNames[tierId] = newName
      }
      onUpdateTierListCustomNames(list.id, updatedCustomNames)
    },
    [list.id, list.customTierNames, onUpdateTierListCustomNames]
  )

  const handleEnterPresentation = useCallback(() => {
    setIsPresentationMode(true)
    document.documentElement.requestFullscreen?.().catch(() => {
      // Fullscreen may be denied by the browser — presentation overlay still works
    })
  }, [])

  const handleExitPresentation = useCallback(() => {
    setIsPresentationMode(false)
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  const handleDownloadScreenshot = useCallback(async () => {
    const target = isPresentationMode ? presentationContentRef.current : normalDndRef.current
    if (!target) return
    setIsDownloading(true)
    try {
      const dataUrl = await toPng(target, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: theme === 'dark' ? '#030712' : '#f3f4f6',
      })
      const link = document.createElement('a')
      link.download = `${list.name}-tier-list.png`
      link.href = dataUrl
      link.click()
    } finally {
      setIsDownloading(false)
    }
  }, [isPresentationMode, list.name, theme])

  // Exit presentation mode when browser exits fullscreen (e.g. Escape key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsPresentationMode(false)
      }
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  return (
    <>
      {/* Presentation / fullscreen overlay */}
      {isPresentationMode && (
        <div className="fixed inset-0 z-50 bg-gray-100 dark:bg-gray-950 flex flex-col">
          {/* Control bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-black/10 dark:border-white/10 flex-shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-2xl leading-none">{list.emoji}</span>
              <span className={`text-lg font-bold ${TEXT.primary} truncate`}>{list.name}</span>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={handleExitPresentation}
                className={`text-2xl font-bold bg-transparent border-none cursor-pointer hover:opacity-75 ${TEXT.primary} transition-all duration-300 hover:scale-110`}
                aria-label={t.tierList.exitPresentation}
              >
                &times;
              </button>
            </div>
          </div>

          {/* Scrollable DnD area — captured for screenshot */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-950">
            <div ref={presentationContentRef}>
              <TierDndContainer
                items={list.items}
                onMoveItem={handleMoveItem}
                onReorderItems={handleReorderItems}
                onEdit={(item) => handleEditItemDialogVisibility(true, item)}
                onDelete={(id) => handleDeleteItemDialogVisibility(true, id)}
                editLabel={t.common.actions.edit}
                deleteLabel={t.common.actions.delete}
                searchQuery=""
                editMode={editMode}
                availableTiers={list.availableTiers ?? undefined}
                customTierNames={list.customTierNames ?? undefined}
                onTierNameChange={handleTierNameChange}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mb-6">
        <Button variant="secondary" onClick={onBack}>
          ← {t.list.navigation.yourLists}
        </Button>
      </div>

      <TierAddItemDialog
        ref={addItemDialogRef}
        listName={list.name}
        maxId={maxId}
        onAdd={handleAdd}
        onClose={() => addItemDialogRef.current?.close()}
        {...(list.availableTiers && { availableTiers: list.availableTiers })}
      />

      <DeleteItemDialog ref={deleteItemDialogRef} onConfirm={handleConfirmDelete} />

      <TierEditItemDialog
        ref={editItemDialogRef}
        item={editingItem}
        onSave={handleUpdateItem}
        onClose={() => handleEditItemDialogVisibility(false)}
        {...(list.availableTiers && { availableTiers: list.availableTiers })}
      />

      <section>
        <div className={`${GLASS.section} grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6`}>
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <button
                onClick={handleDownloadScreenshot}
                disabled={isDownloading}
                title={t.tierList.downloadScreenshot}
                aria-label={t.tierList.downloadScreenshot}
                className={`p-2 rounded-xl glass ${TEXT.primary} ${TRANSITION} hover:scale-105 hover:-translate-y-0.5 cursor-pointer text-xl hover:bg-white/80 dark:hover:bg-gray-700/80 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0`}
              >
                {isDownloading ? '⏳' : '📸'}
              </button>
              <button
                onClick={handleEnterPresentation}
                title={t.tierList.presentationMode}
                aria-label={t.tierList.presentationMode}
                className={`p-2 rounded-xl glass ${TEXT.primary} ${TRANSITION} hover:scale-105 hover:-translate-y-0.5 cursor-pointer text-xl hover:bg-white/80 dark:hover:bg-gray-700/80`}
              >
                🖥️
              </button>
              <button
                onClick={() => setEditMode(!editMode)}
                title={editMode ? t.common.actions.done : t.common.actions.editMode}
                aria-label={editMode ? t.common.actions.done : t.common.actions.editMode}
                className={`p-2 rounded-xl glass ${TEXT.primary} ${TRANSITION} hover:scale-105 hover:-translate-y-0.5 cursor-pointer text-xl hover:bg-white/80 dark:hover:bg-gray-700/80 ${editMode ? 'ring-2 ring-blue-500/70' : ''}`}
              >
                {editMode ? '✓' : '✏️'}
              </button>
            </div>
            <Button onClick={() => addItemDialogRef.current?.open()}>
              + {t.list.actions.addItem}
            </Button>
          </div>
        </header>

        <div ref={normalDndRef}>
          <TierDndContainer
            items={list.items}
            onMoveItem={handleMoveItem}
            onReorderItems={handleReorderItems}
            onEdit={(item) => handleEditItemDialogVisibility(true, item)}
            onDelete={(id) => handleDeleteItemDialogVisibility(true, id)}
            editLabel={t.common.actions.edit}
            deleteLabel={t.common.actions.delete}
            searchQuery={searchQuery}
            editMode={editMode}
            availableTiers={list.availableTiers ?? undefined}
            customTierNames={list.customTierNames ?? undefined}
            onTierNameChange={handleTierNameChange}
          />
        </div>
      </section>
    </>
  )
}
