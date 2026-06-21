import { useState, useEffect, type FC } from 'react'
import { TIERS, type TierId } from '@/constants'
import { Input, Label } from '@/ui'
import { TEXT, BORDERS, BG } from '@/ui/styles'
import { useTranslation } from '@/hooks/useTranslation'

// Maximum length for tier names (including whitespaces)
const MAX_TIER_NAME_LENGTH = 18

interface TierNamesEditorProps {
  selectedTiers: TierId[]
  customTierNames: Partial<Record<TierId, string>>
  onChange: (customTierNames: Partial<Record<TierId, string>>) => void
}

export const TierNamesEditor: FC<TierNamesEditorProps> = ({
  selectedTiers,
  customTierNames,
  onChange,
}) => {
  const [localNames, setLocalNames] = useState<Partial<Record<TierId, string>>>(customTierNames)
  const { t } = useTranslation()

  useEffect(() => {
    setLocalNames(customTierNames)
  }, [customTierNames])

  const handleNameChange = (tierId: TierId, newName: string) => {
    const updatedNames = { ...localNames }

    // Store the raw value (with spaces)
    if (newName === '') {
      // Allow clearing the input
      delete updatedNames[tierId]
    } else {
      updatedNames[tierId] = newName
    }

    setLocalNames(updatedNames)

    // Only send to parent if trimmed value is meaningful
    const trimmedName = newName.trim()
    const outputNames = { ...localNames }

    if (trimmedName === '' || trimmedName === tierId) {
      // Remove custom name if empty or same as default
      delete outputNames[tierId]
    } else {
      outputNames[tierId] = newName
    }

    onChange(outputNames)
  }

  const handleReset = (tierId: TierId) => {
    const updatedNames = { ...localNames }
    delete updatedNames[tierId]
    setLocalNames(updatedNames)
    onChange(updatedNames)
  }

  if (selectedTiers.length === 0) return null

  return (
    <div className="space-y-3">
      <Label>{t.tierList.customTierNamesLabel}</Label>
      <div className="space-y-2">
        {selectedTiers.map((tierId) => {
          const tier = TIERS.find((t) => t.id === tierId)
          if (!tier) return null

          const customName = localNames[tierId]
          const displayName = customName !== undefined ? customName : ''

          return (
            <div
              key={tierId}
              className={`flex items-center gap-3 p-2 rounded-lg ${BG.overlay} border ${BORDERS.primary}`}
            >
              {/* Tier preview */}
              <div
                className={`${tier.color} ${TEXT.primary} w-12 h-12 flex items-center justify-center rounded-lg font-bold text-xl shadow-md flex-shrink-0`}
              >
                {tierId}
              </div>

              {/* Name input */}
              <div className="flex-1">
                <Input
                  type="text"
                  value={displayName}
                  onChange={(e) => {
                    const value = e.target.value
                    if (value.length <= MAX_TIER_NAME_LENGTH) {
                      handleNameChange(tierId, value)
                    }
                  }}
                  placeholder={t.tierList.customTierNamesPlaceholder}
                  maxLength={MAX_TIER_NAME_LENGTH}
                />
              </div>

              {/* Reset button */}
              {customName !== undefined && customName !== '' && (
                <button
                  type="button"
                  onClick={() => handleReset(tierId)}
                  className={`px-3 py-2 rounded-lg ${TEXT.secondary} hover:${TEXT.primary} transition-colors text-sm`}
                  title={t.tierList.resetCustomTierName}
                >
                  ↺
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
