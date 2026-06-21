import type { FC, InputHTMLAttributes } from 'react'
import { GLASS, FOCUS_RING, TEXT } from './styles'

interface RatingInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> {
  value: number
  onChange: (value: number) => void
}

export const RatingInput: FC<RatingInputProps> = ({ value, onChange, ...props }) => {
  return (
    <div className="flex flex-col items-center w-full">
      <div
        className={`h-12 w-24 flex justify-center items-center mb-4 text-xl font-bold ${TEXT.primary} ${GLASS.base} rounded-2xl shadow-lg`}
      >
        {value} / 10
      </div>
      <input
        type="range"
        min={0}
        max={10}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`mb-3 w-full h-3 rounded-full cursor-pointer ${FOCUS_RING} ${GLASS.base} appearance-none`}
        style={{
          background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${value * 10}%, rgba(156, 163, 175, 0.3) ${value * 10}%, rgba(156, 163, 175, 0.3) 100%)`,
        }}
        {...props}
      />
      <div className="flex justify-between w-full text-xs text-gray-700 dark:text-gray-300 font-medium">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
          <span key={num}>{num}</span>
        ))}
      </div>
    </div>
  )
}
