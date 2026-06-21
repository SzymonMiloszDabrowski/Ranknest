import { useState, useMemo } from 'react'
import type { RatingItem, SortBy } from '@/types'

export const useItemsFilter = (items: RatingItem[]) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortBy>('rating-desc')

  const filteredAndSorted = useMemo(() => {
    // Search
    const filtered = items.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    // Sort
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'rating-desc':
          return b.rating - a.rating
        case 'rating-asc':
          return a.rating - b.rating
        case 'created-at-asc':
          return a.createdAt - b.createdAt
        case 'created-at-desc':
          return b.createdAt - a.createdAt
        case 'name-az':
          return a.name.localeCompare(b.name)
        case 'name-za':
          return b.name.localeCompare(a.name)
      }
    })
  }, [items, searchQuery, sortBy])

  return {
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filteredAndSorted,
  }
}
