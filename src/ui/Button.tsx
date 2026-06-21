import type { ButtonHTMLAttributes } from 'react'
import type { ButtonVariant } from '@/types'
import { TRANSITION, SCALE, TEXT } from './styles'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-blue-500/80 text-white hover:bg-blue-600/90 shadow-lg shadow-blue-500/30',
  secondary: 'bg-gray-500/80 text-white hover:bg-gray-600/90 shadow-lg shadow-gray-500/30',
  success: 'bg-green-500/80 text-white hover:bg-green-600/90 shadow-lg shadow-green-500/30',
  danger: 'bg-red-500/80 text-white hover:bg-red-600/90 shadow-lg shadow-red-500/30',
  gray: `glass ${TEXT.primary} hover:bg-white/80 dark:hover:bg-gray-800/80`,
}

export const Button = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const baseClasses = `px-4 py-2 rounded-xl ${TRANSITION} cursor-pointer ${SCALE.hover.sm} hover:-translate-y-0.5 backdrop-blur-sm font-medium`

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  )
}
