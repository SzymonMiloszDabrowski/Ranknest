// Tier definitions for TierList (order matters for display and sorting)
export const TIERS = [
  { id: 'S', color: 'bg-red-600/20' },
  { id: 'A', color: 'bg-orange-500/20' },
  { id: 'B', color: 'bg-yellow-500/20' },
  { id: 'C', color: 'bg-green-500/20' },
  { id: 'D', color: 'bg-blue-600/20' },
  { id: 'E', color: 'bg-purple-500/20' },
  { id: 'F', color: 'bg-pink-500/20' },
] as const

export type Tier = (typeof TIERS)[number]
export type TierId = Tier['id']
