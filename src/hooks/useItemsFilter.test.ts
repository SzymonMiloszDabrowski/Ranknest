import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useItemsFilter } from '@/hooks/useItemsFilter'
import type { RatingItem } from '@/types'

const makeItem = (overrides: Partial<RatingItem> & { id: number }): RatingItem => ({
  name: 'Item',
  rating: 5,
  createdAt: Date.now(),
  ...overrides,
})

const ITEMS: RatingItem[] = [
  makeItem({ id: 1, name: 'Alpha', rating: 8, createdAt: 1000 }),
  makeItem({ id: 2, name: 'Beta', rating: 3, createdAt: 2000 }),
  makeItem({ id: 3, name: 'Gamma', rating: 10, createdAt: 3000 }),
  makeItem({ id: 4, name: 'Delta', rating: 6, createdAt: 4000 }),
]

describe('useItemsFilter — sorting', () => {
  it('sorts by highest rating by default (rating-desc)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    const ids = result.current.filteredAndSorted.map((i) => i.id)
    expect(ids).toEqual([3, 1, 4, 2])
  })

  it('sorts by lowest rating (rating-asc)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSortBy('rating-asc'))
    const ids = result.current.filteredAndSorted.map((i) => i.id)
    expect(ids).toEqual([2, 4, 1, 3])
  })

  it('sorts by newest first (created-at-desc)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSortBy('created-at-desc'))
    const ids = result.current.filteredAndSorted.map((i) => i.id)
    expect(ids).toEqual([4, 3, 2, 1])
  })

  it('sorts by oldest first (created-at-asc)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSortBy('created-at-asc'))
    const ids = result.current.filteredAndSorted.map((i) => i.id)
    expect(ids).toEqual([1, 2, 3, 4])
  })

  it('sorts alphabetically A–Z (name-az)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSortBy('name-az'))
    const names = result.current.filteredAndSorted.map((i) => i.name)
    expect(names).toEqual(['Alpha', 'Beta', 'Delta', 'Gamma'])
  })

  it('sorts alphabetically Z–A (name-za)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSortBy('name-za'))
    const names = result.current.filteredAndSorted.map((i) => i.name)
    expect(names).toEqual(['Gamma', 'Delta', 'Beta', 'Alpha'])
  })
})

describe('useItemsFilter — search', () => {
  it('filters items matching the query (case-insensitive)', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSearchQuery('alp'))
    expect(result.current.filteredAndSorted).toHaveLength(1)
    expect(result.current.filteredAndSorted[0]?.name).toBe('Alpha')
  })

  it('returns empty results when the query matches nothing', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSearchQuery('xyz-no-match'))
    expect(result.current.filteredAndSorted).toHaveLength(0)
  })

  it('returns all items for an empty query', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSearchQuery(''))
    expect(result.current.filteredAndSorted).toHaveLength(ITEMS.length)
  })

  it('is case-insensitive when searching', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    act(() => result.current.setSearchQuery('BETA'))
    expect(result.current.filteredAndSorted).toHaveLength(1)
    expect(result.current.filteredAndSorted[0]?.name).toBe('Beta')
  })

  it('returns multiple results when several items match the query', () => {
    const items = [
      makeItem({ id: 1, name: 'apple', rating: 5, createdAt: 1000 }),
      makeItem({ id: 2, name: 'pineapple', rating: 7, createdAt: 2000 }),
      makeItem({ id: 3, name: 'banana', rating: 3, createdAt: 3000 }),
    ]
    const { result } = renderHook(() => useItemsFilter(items))
    act(() => result.current.setSearchQuery('apple'))
    expect(result.current.filteredAndSorted).toHaveLength(2)
  })
})

describe('useItemsFilter — filter + sort combined', () => {
  it('filters and then sorts results', () => {
    const items = [
      makeItem({ id: 1, name: 'apple', rating: 4, createdAt: 1000 }),
      makeItem({ id: 2, name: 'apricot', rating: 9, createdAt: 2000 }),
      makeItem({ id: 3, name: 'banana', rating: 6, createdAt: 3000 }),
    ]
    const { result } = renderHook(() => useItemsFilter(items))
    act(() => {
      result.current.setSearchQuery('ap')
      result.current.setSortBy('rating-asc')
    })
    const ids = result.current.filteredAndSorted.map((i) => i.id)
    expect(ids).toEqual([1, 2])
  })
})

describe('useItemsFilter — empty list', () => {
  it('handles an empty item list gracefully', () => {
    const { result } = renderHook(() => useItemsFilter([]))
    expect(result.current.filteredAndSorted).toHaveLength(0)
  })
})

describe('useItemsFilter — initial state', () => {
  it('searchQuery is an empty string', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    expect(result.current.searchQuery).toBe('')
  })

  it('default sortBy is rating-desc', () => {
    const { result } = renderHook(() => useItemsFilter(ITEMS))
    expect(result.current.sortBy).toBe('rating-desc')
  })
})
