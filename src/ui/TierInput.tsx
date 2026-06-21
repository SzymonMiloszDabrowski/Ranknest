import type { FC, InputHTMLAttributes } from 'react'
import { TIERS, type TierId } from '@/constants'
import { SCALE, TEXT } from './styles'

interface TierInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: TierId | null
  onChange: (value: TierId | null) => void
  availableTiers?: TierId[]
}

export const TierInput: FC<TierInputProps> = ({ value, onChange, availableTiers, ...props }) => {
  const displayTiers = availableTiers ? TIERS.filter((t) => availableTiers.includes(t.id)) : TIERS

  return (
    <div className="flex flex-col w-full">
      <div className="grid grid-cols-7 gap-2 w-full">
        {displayTiers.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => onChange(tier.id)}
            className={`
              ${tier.color} ${TEXT.primary} text-2xl font-bold py-4 rounded-xl cursor-pointer
              transition-all duration-300
              ${
                value === tier.id
                  ? `ring-4 ring-blue-500 ${SCALE.sm} shadow-xl`
                  : `opacity-50 hover:opacity-90 ${SCALE.hover.sm} shadow-md`
              }
            `}
            aria-label={`Tier ${tier.id}`}
            aria-pressed={value === tier.id}
          >
            {tier.id}
          </button>
        ))}
      </div>
      <input type="hidden" value={value ?? ''} {...props} />
    </div>
  )
}
