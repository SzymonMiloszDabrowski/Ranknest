import type { LabelHTMLAttributes } from 'react'

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>

export const Label = ({ className = '', children, ...props }: LabelProps) => {
  const baseClasses = 'block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2'

  return (
    <label className={`${baseClasses} ${className}`.trim()} {...props}>
      {children}
    </label>
  )
}
