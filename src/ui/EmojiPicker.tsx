import { useState } from 'react'
import { Label } from './Label'
import { useTranslation } from '@/hooks/useTranslation'
import { EMOJI_CATEGORIES, EMOJI_ICONS } from '@/constants/emoji'
import type { EmojiCategory } from '@/types'
import { GLASS, TRANSITION, SCALE } from './styles'

interface EmojiPickerProps {
  value: string
  onChange: (emoji: string) => void
  label?: string
}

export const EmojiPicker = ({ value, onChange, label }: EmojiPickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<EmojiCategory>('popular')
  const { t } = useTranslation()

  return (
    <>
      {label && <Label>{label}</Label>}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-10 flex items-center justify-center text-2xl ${GLASS.base} rounded-xl ${SCALE.hover.md} ${GLASS.hover} ${TRANSITION} cursor-pointer`}
        >
          {value}
        </button>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10 backdrop-blur-sm bg-black/20"
            onClick={() => setIsOpen(false)}
          />
          <div
            className={`absolute top-2 left-2 right-2 z-20 p-4 ${GLASS.strong} rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300`}
          >
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
              {(Object.keys(EMOJI_CATEGORIES) as EmojiCategory[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs rounded-xl whitespace-nowrap ${TRANSITION} font-semibold cursor-pointer ${
                    activeCategory === category
                      ? `bg-blue-500/90 text-white shadow-lg ${SCALE.sm}`
                      : `${GLASS.base} text-gray-800 dark:text-gray-200 ${SCALE.hover.sm} ${GLASS.hover}`
                  }`}
                >
                  {EMOJI_ICONS[category]} {t.form.emojiCategories[category]}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-8 gap-1 max-h-32 overflow-y-auto">
              {EMOJI_CATEGORIES[activeCategory].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    onChange(emoji)
                    setIsOpen(false)
                  }}
                  className={`w-8 h-8 flex items-center justify-center text-xl ${SCALE.hover.lg} ${GLASS.base} rounded-xl ${TRANSITION} cursor-pointer`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  )
}
