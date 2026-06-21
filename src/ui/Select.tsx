import { useState, useRef, useEffect } from 'react'
import { TRANSITION, GLASS, FOCUS_RING, BORDERS, TEXT } from './styles'
import { useTranslation } from '@/hooks/useTranslation'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SelectProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  fullWidth?: boolean
  disabled?: boolean
  className?: string
}

export const Select = ({
  options,
  value,
  onChange,
  placeholder,
  fullWidth = true,
  disabled = false,
  className = '',
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  const selectedOption = options.find((opt) => opt.value === value)
  const defaultPlaceholder = placeholder || t.common.ui.selectPlaceholder

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && dropdownRef.current) {
      const highlightedElement = dropdownRef.current.children[highlightedIndex] as HTMLElement
      if (highlightedElement) {
        highlightedElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      }
    }
  }, [highlightedIndex, isOpen])

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen)
      setHighlightedIndex(-1)
    }
  }

  const handleSelect = (option: SelectOption) => {
    if (!option.disabled) {
      onChange(option.value)
      setIsOpen(false)
      setHighlightedIndex(-1)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
        } else if (highlightedIndex >= 0 && highlightedIndex < options.length) {
          const option = options[highlightedIndex]
          if (option && !option.disabled) {
            handleSelect(option)
          }
        }
        break
      case 'ArrowDown':
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
        } else {
          setHighlightedIndex((prev) => {
            let next = prev + 1
            while (next < options.length && options[next]?.disabled) {
              next++
            }
            return next < options.length ? next : prev
          })
        }
        break
      case 'ArrowUp':
        event.preventDefault()
        if (isOpen) {
          setHighlightedIndex((prev) => {
            let next = prev - 1
            while (next >= 0 && options[next]?.disabled) {
              next--
            }
            return next >= 0 ? next : prev
          })
        }
        break
      case 'Home':
        event.preventDefault()
        if (isOpen) {
          setHighlightedIndex(options.findIndex((opt) => !opt.disabled))
        }
        break
      case 'End':
        event.preventDefault()
        if (isOpen) {
          for (let i = options.length - 1; i >= 0; i--) {
            if (!options[i]?.disabled) {
              setHighlightedIndex(i)
              break
            }
          }
        }
        break
    }
  }

  const baseClasses = `px-4 py-3 ${GLASS.base} rounded-xl ${FOCUS_RING} ${TEXT.primary} ${TRANSITION} ${GLASS.hover}`
  const widthClass = fullWidth ? 'w-full' : ''
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return (
    <div
      ref={containerRef}
      className={`relative ${widthClass} ${className}`.trim()}
      onKeyDown={handleKeyDown}
    >
      {/* Select Button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className={`${baseClasses} ${widthClass} ${disabledClass} flex items-center justify-between gap-2`.trim()}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedOption ? '' : TEXT.tertiary}>
          {selectedOption ? selectedOption.label : defaultPlaceholder}
        </span>
        <svg
          className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`absolute z-50 mt-2 ${widthClass} max-h-42 overflow-y-auto ${GLASS.strong} rounded-xl shadow-xl border ${BORDERS.primary}`}
          role="listbox"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value
            const isHighlighted = index === highlightedIndex
            const optionDisabled = option.disabled

            return (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`
                  px-4 py-3 cursor-pointer ${TRANSITION}
                  ${isSelected ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400 font-medium' : TEXT.primary}
                  ${isHighlighted && !optionDisabled ? 'bg-gray-200/50 dark:bg-gray-700/50' : ''}
                  ${!isSelected && !isHighlighted ? 'hover:bg-gray-200/50 dark:hover:bg-gray-700/50' : ''}
                  ${optionDisabled ? 'opacity-50 cursor-not-allowed' : ''}
                `.trim()}
                role="option"
                aria-selected={isSelected}
                aria-disabled={optionDisabled}
              >
                {option.label}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
