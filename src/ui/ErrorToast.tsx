import { useTranslation } from '@/hooks/useTranslation'
import type { AppError } from '@/contexts/ErrorContext'

interface ErrorToastProps {
  error: AppError | null
  onClose: () => void
}

export const ErrorToast = ({ error, onClose }: ErrorToastProps) => {
  const { t } = useTranslation()

  if (!error) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className="glass bg-red-500/90 backdrop-blur-sm text-white px-6 py-4 rounded-xl shadow-lg shadow-red-500/30 max-w-md">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">⚠️</span>
              <h3 className="font-semibold">{t.errors.title}</h3>
            </div>
            <p className="text-sm opacity-90">{error.message}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
            aria-label={t.errors.closeLabel}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
