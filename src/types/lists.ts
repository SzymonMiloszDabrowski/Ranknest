import type { TierId } from '@/constants'

export interface RatingItem {
  id: number
  name: string
  description?: string
  rating: number
  createdAt: number
}

export interface TierItem {
  id: number
  name: string
  tier: TierId | null
  priority: number
  createdAt: number
  image?: string
}

// Legacy type for backwards compatibility
export type Item = RatingItem | TierItem

export type ListType = 'rating' | 'tier'

interface BaseList {
  id: number
  name: string
  emoji: string
  createdAt: number
  pinned?: boolean
  archived?: boolean
}

export interface RatingList extends BaseList {
  type: 'rating'
  items: RatingItem[]
}

export interface TierList extends BaseList {
  type: 'tier'
  items: TierItem[]
  availableTiers?: TierId[]
  customTierNames?: Partial<Record<TierId, string>>
}

export type AnyList = RatingList | TierList
