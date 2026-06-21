import type { ReactNode } from 'react'
import { GLASS, TRANSITION, SCALE } from './styles'

interface ToggleSwitchOption<T extends string> {
  value: T
  label: ReactNode
}

interface ToggleSwitchProps<T extends string> {
  name: string
  legend: string
  value: T
  onChange: (value: T) => void
  options: [ToggleSwitchOption<T>, ToggleSwitchOption<T>]
  size?: 'sm' | 'md'
  className?: string
}

export function ToggleSwitch<T extends string>({
  name,
  legend,
  value,
  onChange,
  options,
  size = 'md',
  className,
}: ToggleSwitchProps<T>) {
  const [, second] = options
  const isSecond = value === second.value

  const containerPadding = size === 'sm' ? 'p-1' : 'p-1.5'
  const containerWidth = className ?? (size === 'sm' ? 'w-28' : 'w-48')
  const labelPadding = size === 'sm' ? 'py-1.5 text-xs' : 'py-2 text-sm'
  const hoverScale = size === 'sm' ? SCALE.hover.sm : SCALE.hover.md

  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div
        className={`relative ${GLASS.base} rounded-full ${containerPadding} flex items-center ${containerWidth}`}
      >
        {options.map((opt) => (
          <input
            key={opt.value}
            type="radio"
            id={`${name}-${opt.value}`}
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="sr-only"
          />
        ))}
        <div className="relative w-full flex items-center justify-between">
          {options.map((opt) => (
            <label
              key={opt.value}
              htmlFor={`${name}-${opt.value}`}
              className={`flex items-center justify-center w-1/2 ${labelPadding} font-medium cursor-pointer z-10 ${TRANSITION} ${hoverScale} text-gray-900 dark:text-gray-100`}
            >
              {opt.label}
            </label>
          ))}
          <div
            className={`absolute top-0 h-full w-1/2 bg-gray-200/50 dark:bg-gray-700/80 rounded-full shadow-lg backdrop-blur-sm transition-transform duration-300 ease-in-out ${
              isSecond ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
        </div>
      </div>
    </fieldset>
  )
}
