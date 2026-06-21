import { useState, useEffect, useRef, type FC } from 'react'
import type { TierId } from '@/constants'
import { TEXT, BORDERS } from '@/ui/styles'

// Maximum length for tier names (including whitespaces)
const MAX_TIER_NAME_LENGTH = 18

interface TierLabelProps {
  tierId: TierId
  color: string
  customName?: string | undefined
  onNameChange?: ((tierId: TierId, newName: string) => void) | undefined
  editMode?: boolean
}

// Calculate font size based on name length
const getFontSize = (text: string): string => {
  const length = text.length
  if (length <= 1) return 'text-5xl' // Single character (S, A, B, etc.)
  if (length <= 3) return 'text-4xl'
  if (length <= 5) return 'text-3xl'
  if (length <= 8) return 'text-2xl'
  if (length <= 12) return 'text-xl'
  return 'text-lg' // For longer names (up to 18 chars)
}

export const TierLabel: FC<TierLabelProps> = ({
  tierId,
  color,
  customName,
  onNameChange,
  editMode = false,
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(customName || tierId)
  const inputRef = useRef<HTMLInputElement>(null)

  const displayName = customName || tierId
  const fontSize = getFontSize(displayName)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEditValue(customName || tierId)
  }, [customName, tierId])

  const handleDoubleClick = () => {
    if (editMode && onNameChange) {
      setIsEditing(true)
    }
  }

  const handleBlur = () => {
    const trimmedValue = editValue.trim()
    if (trimmedValue && trimmedValue !== displayName) {
      onNameChange?.(tierId, trimmedValue)
    } else if (!trimmedValue) {
      // If empty, reset to default
      setEditValue(tierId)
      onNameChange?.(tierId, '')
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur()
    } else if (e.key === 'Escape') {
      setEditValue(displayName)
      setIsEditing(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= MAX_TIER_NAME_LENGTH) {
      setEditValue(value)
    }
  }

  if (isEditing) {
    return (
      <div
        className={`${color} flex items-center justify-center w-24 flex-shrink-0 border-r ${BORDERS.primary} p-2`}
      >
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          maxLength={MAX_TIER_NAME_LENGTH}
          className={`${color} ${TEXT.primary} ${fontSize} font-bold text-center bg-transparent border-2 ${BORDERS.focus} rounded px-1 w-full outline-none`}
          style={{ caretColor: 'currentColor' }}
        />
      </div>
    )
  }

  return (
    <div
      className={`
        ${color} flex items-center justify-center p-4 w-24 flex-shrink-0 border-r ${BORDERS.primary} drop-shadow-lg 
        ${editMode && onNameChange ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}
      `}
      onDoubleClick={handleDoubleClick}
      title={editMode && onNameChange ? 'Kliknij dwukrotnie, aby edytować' : undefined}
    >
      <p className={`break-words text-center overflow-hidden font-bold ${fontSize}`}>
        {displayName}
      </p>
    </div>
  )
}
