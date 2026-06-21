import type { FC } from 'react'
import { TIERS, type TierId } from '@/constants'
import { TEXT } from './styles'

interface TierSelectorProps {
  selectedTiers: TierId[]
  onChange: (tiers: TierId[]) => void
}

export const TierSelector: FC<TierSelectorProps> = ({ selectedTiers, onChange }) => {
  const toggleTier = (tierId: TierId) => {
    if (selectedTiers.includes(tierId)) {
      // Don't allow deselecting if it's the last one
      if (selectedTiers.length > 1) {
        onChange(selectedTiers.filter((id) => id !== tierId))
      }
    } else {
      onChange([...selectedTiers, tierId])
    }
  }

  return (
    <div className="flex flex-col w-full">
      <div className="grid grid-cols-7 gap-2 w-full">
        {TIERS.map((tier) => {
          const isSelected = selectedTiers.includes(tier.id)
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => toggleTier(tier.id)}
              className={`
                ${tier.color} ${TEXT.primary} text-xl font-bold py-3 rounded-lg cursor-pointer
                transition-all duration-200
                ${
                  isSelected
                    ? `ring-2 ring-blue-500 opacity-100 shadow-lg scale-105`
                    : `opacity-30 hover:opacity-50 shadow-sm`
                }
              `}
              aria-label={`${isSelected ? 'Odznacz' : 'Zaznacz'} tier ${tier.id}`}
              title={`${isSelected ? 'Odznacz' : 'Zaznacz'} tier ${tier.id}`}
            >
              {tier.id}
            </button>
          )
        })}
      </div>
    </div>
  )
}
