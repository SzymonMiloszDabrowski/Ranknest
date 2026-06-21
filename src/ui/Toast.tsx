import { useTranslation } from '@/hooks/useTranslation'
import { useState, type FC } from 'react'
import { getCookie, setCookie } from '@/utils/cookies'
import type { ToastVariant } from '@/types'
import { TRANSITION, SCALE, TEXT } from './styles'

interface ToastProps {
  variant?: ToastVariant
  message: string
  cookieKey: string
  durationDays?: number
}

const variantClasses: Record<ToastVariant, string> = {
  primary: 'bg-blue-500/90 text-white shadow-lg shadow-blue-500/30',
  secondary: 'bg-gray-500/90 text-white shadow-lg shadow-gray-500/30',
  success: 'bg-green-500/90 text-white shadow-lg shadow-green-500/30',
  danger: 'bg-red-500/90 text-white shadow-lg shadow-red-500/30',
  warning: 'bg-yellow-500/90 text-white shadow-lg shadow-yellow-500/30',
  gray: `glass ${TEXT.primary}`,
}

const Toast: FC<ToastProps> = ({ variant = 'primary', message, cookieKey, durationDays = 60 }) => {
  const [visible, setVisible] = useState(() => !getCookie(cookieKey))
  const baseClasses = `px-6 py-4 mb-4 rounded-2xl flex items-center backdrop-blur-md`
  const { t } = useTranslation()

  const handleClose = () => {
    setCookie(cookieKey, 'closed', durationDays)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={`${baseClasses} ${variantClasses[variant]}`} role="alert">
      <p>{message}</p>
      <button
        onClick={handleClose}
        className={`ml-4 text-2xl font-bold bg-transparent border-none cursor-pointer hover:opacity-75 ${SCALE.hover.md} ${TRANSITION}`}
        aria-label={t.common.actions.close}
      >
        &times;
      </button>
    </div>
  )
}

export default Toast
