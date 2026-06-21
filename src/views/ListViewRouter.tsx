import { lazy, Suspense } from 'react'
import type { AnyList, RatingItem, TierItem } from '@/types'
import type { TierId } from '@/constants'
import { LoadingFallback } from '@/ui'

// Lazy load views for code splitting
const RatingListView = lazy(() =>
  import('@/views/list-views/RatingListView').then((module) => ({ default: module.RatingListView }))
)
const TierListView = lazy(() =>
  import('@/views/list-views/TierListView').then((module) => ({ default: module.TierListView }))
)

interface ListViewRouterProps {
  list: AnyList
  onUpdateItems: (items: RatingItem[] | TierItem[]) => void
  onUpdateTierListCustomNames: (
    listId: number,
    customTierNames: Partial<Record<TierId, string>>
  ) => void
  onBack: () => void
}

export const ListViewRouter = ({
  list,
  onUpdateItems,
  onUpdateTierListCustomNames,
  onBack,
}: ListViewRouterProps) => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      {list.type === 'rating' ? (
        <RatingListView
          list={list}
          onUpdateItems={onUpdateItems as (items: RatingItem[]) => void}
          onBack={onBack}
        />
      ) : (
        <TierListView
          list={list}
          onUpdateItems={onUpdateItems as (items: TierItem[]) => void}
          onUpdateTierListCustomNames={onUpdateTierListCustomNames}
          onBack={onBack}
        />
      )}
    </Suspense>
  )
}
