import { useState, useRef, useEffect } from 'react'
import type { AnyList, RatingItem, TierItem, ListType, TierList } from '@/types'
import type { TierId } from '@/constants'
import { loadLists, saveLists } from '@/lib'
import { DEMO_LIST } from '@/constants'
import { useError } from '@/contexts/ErrorContext'
import { useTranslation } from './useTranslation'

export const useLists = () => {
  const [lists, setLists] = useState<AnyList[]>([])
  const [currentListId, setCurrentListId] = useState<number | null>(null)
  const isLoadedRef = useRef(false)
  const saveTimeoutRef = useRef<number | null>(null)
  const { showError } = useError()
  const { t } = useTranslation()

  const currentList = lists.find((list) => list.id === currentListId)

  // Load lists from IndexedDB on mount
  useEffect(() => {
    loadLists()
      .then((loadedLists) => {
        // If no lists exist, create demo lists
        if (loadedLists.length === 0) {
          setLists([DEMO_LIST])
        } else {
          setLists(loadedLists)
        }
        isLoadedRef.current = true
      })
      .catch((err) => {
        console.error('Error loading data:', err)
        showError(t.messages.errors.loadFailed)
        isLoadedRef.current = true
      })
  }, [showError, t.messages.errors.loadFailed])

  // Save lists to IndexedDB with debounce
  useEffect(() => {
    if (isLoadedRef.current) {
      // Clear previous timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }

      // Debounce save operation
      saveTimeoutRef.current = setTimeout(() => {
        saveLists(lists).catch((err) => {
          console.error('Error saving data:', err)
          showError(t.messages.errors.saveFailed)
        })
      }, 500)
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [lists, showError, t.messages.errors.saveFailed])

  const createList = (
    name: string,
    type: ListType,
    emoji: string = '📝',
    availableTiers?: TierId[],
    customTierNames?: Partial<Record<TierId, string>>
  ) => {
    const maxId = lists.length > 0 ? Math.max(...lists.map((list) => list.id)) : 0

    const newList: AnyList =
      type === 'tier'
        ? ({
            id: maxId + 1,
            name,
            emoji,
            type: 'tier',
            items: [],
            createdAt: Date.now(),
            ...(availableTiers && { availableTiers }),
            ...(customTierNames && Object.keys(customTierNames).length > 0 && { customTierNames }),
          } as TierList)
        : {
            id: maxId + 1,
            name,
            emoji,
            type: 'rating',
            items: [],
            createdAt: Date.now(),
          }

    setLists([...lists, newList])
    setCurrentListId(newList.id)
  }

  const updateListItems = (newItems: RatingItem[] | TierItem[]) => {
    if (!currentListId) return

    setLists(
      lists.map((list) => {
        if (list.id !== currentListId) return list
        if (list.type === 'rating') return { ...list, items: newItems as RatingItem[] }
        return { ...list, items: newItems as TierItem[] }
      })
    )
  }

  const updateListName = (listId: number, newName: string, newEmoji: string) => {
    setLists(
      lists.map((list) => (list.id === listId ? { ...list, name: newName, emoji: newEmoji } : list))
    )
  }

  const updateTierListCustomNames = (
    listId: number,
    customTierNames: Partial<Record<TierId, string>>
  ) => {
    setLists(
      lists.map((list) => {
        if (list.id === listId && list.type === 'tier') {
          return { ...list, customTierNames }
        }
        return list
      })
    )
  }

  const deleteList = (listId: number) => {
    setLists(lists.filter((list) => list.id !== listId))
    if (currentListId === listId) {
      setCurrentListId(null)
    }
  }

  const togglePinList = (listId: number) => {
    setLists(lists.map((list) => (list.id === listId ? { ...list, pinned: !list.pinned } : list)))
  }

  const toggleArchiveList = (listId: number) => {
    setLists(
      lists.map((list) => (list.id === listId ? { ...list, archived: !list.archived } : list))
    )
  }

  const selectList = (listId: number) => {
    setCurrentListId(listId)
  }

  const goBack = () => {
    setCurrentListId(null)
  }

  return {
    lists,
    currentList,
    currentListId,
    createList,
    updateListItems,
    updateListName,
    updateTierListCustomNames,
    deleteList,
    togglePinList,
    toggleArchiveList,
    selectList,
    goBack,
  }
}
