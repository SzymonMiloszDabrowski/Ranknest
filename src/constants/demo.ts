import type { RatingList } from '@/types'

// Demo Lists Data
export const DEMO_LIST: RatingList = {
  id: 1,
  name: 'Best Movies 2024',
  emoji: '🎬',
  type: 'rating',
  createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
  pinned: false,
  items: [
    {
      id: 1,
      name: 'Dune: Part Two',
      rating: 9.5,
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
    },
    {
      id: 2,
      name: 'Oppenheimer',
      rating: 9,
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 6,
    },
    {
      id: 3,
      name: 'Poor Things',
      rating: 8.5,
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    },
    {
      id: 4,
      name: 'The Zone of Interest',
      rating: 8.5,
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
    },
    {
      id: 5,
      name: 'Killers of the Flower Moon',
      rating: 8,
      createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
    },
  ],
}
