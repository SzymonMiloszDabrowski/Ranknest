import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import { TRANSITION, GLASS, FOCUS_RING, TEXT } from './styles'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ fullWidth = true, className = '', ...props }, ref) => {
    const baseClasses = `px-4 py-3 ${GLASS.base} rounded-xl ${FOCUS_RING} ${TEXT.primary} placeholder-gray-500 dark:placeholder-gray-400 ${TRANSITION} ${GLASS.hover}`
    const widthClass = fullWidth ? 'w-full' : ''

    return (
      <input ref={ref} className={`${baseClasses} ${widthClass} ${className}`.trim()} {...props} />
    )
  }
)

Input.displayName = 'Input'
