import { forwardRef } from 'react'
import type { TierItem } from '@/types'
import type { TierId } from '@/constants'
import { TIERS } from '@/constants'
import { BORDERS, TEXT } from '@/ui/styles'

const getFontSize = (text: string): string => {
  const length = text.length
  if (length <= 1) return 'text-5xl'
  if (length <= 3) return 'text-4xl'
  if (length <= 5) return 'text-3xl'
  if (length <= 8) return 'text-2xl'
  if (length <= 12) return 'text-xl'
  return 'text-lg'
}

interface TierPresentationGridProps {
  items: TierItem[]
  availableTiers?: TierId[]
  customTierNames?: Partial<Record<TierId, string>>
  listEmoji?: string
  listName?: string
}

export const TierPresentationGrid = forwardRef<HTMLDivElement, TierPresentationGridProps>(
  ({ items, availableTiers, customTierNames, listEmoji, listName }, ref) => {
    const displayTiers = availableTiers ? TIERS.filter((t) => availableTiers.includes(t.id)) : TIERS

    const tieredRows = displayTiers
      .map((tier) => ({
        ...tier,
        items: items
          .filter((item) => item.tier === tier.id)
          .sort((a, b) => a.priority - b.priority),
      }))
      .filter((row) => row.items.length > 0)

    return (
      <div ref={ref} className="overflow-hidden rounded-2xl border border-white/20">
        {listEmoji && listName && (
          <div
            className={`flex items-center gap-3 px-5 py-4 border-b ${BORDERS.primary} bg-black/20`}
          >
            <span className="text-3xl leading-none">{listEmoji}</span>
            <h2 className={`text-xl font-bold ${TEXT.primary}`}>{listName}</h2>
          </div>
        )}

        {tieredRows.map((tier, index) => {
          const displayName = customTierNames?.[tier.id as TierId] ?? tier.id
          const fontSize = getFontSize(displayName)
          const isLast = index === tieredRows.length - 1

          return (
            <div
              key={tier.id}
              className={`flex gap-0 ${!isLast ? `border-b ${BORDERS.primary}` : ''}`}
            >
              {/* Tier label */}
              <div
                className={`${tier.color} flex items-center justify-center p-4 w-24 flex-shrink-0 border-r ${BORDERS.primary} drop-shadow-lg`}
              >
                <p className={`break-words text-center overflow-hidden font-bold ${fontSize}`}>
                  {displayName}
                </p>
              </div>

              {/* Items */}
              <div className="flex-1 p-4 min-h-20">
                <div className="flex flex-wrap items-start gap-3">
                  {tier.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-2 bg-white/10 border ${BORDERS.primary} rounded-xl p-3`}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-w-[120px] max-h-[120px] object-contain rounded-lg shadow-sm"
                        />
                      ) : (
                        <p className={`${TEXT.primary} font-semibold text-sm`} title={item.name}>
                          {item.name}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }
)

TierPresentationGrid.displayName = 'TierPresentationGrid'
