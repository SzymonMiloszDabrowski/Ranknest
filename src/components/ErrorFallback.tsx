import { useTranslation } from '@/hooks/useTranslation'
import { TEXT } from '@/ui/styles'

export const ErrorFallback = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass p-8 rounded-xl max-w-md w-full text-center">
        <h1 className={`text-2xl font-bold text-red-500 mb-4`}>⚠️ {t.errors.pageTitle}</h1>
        <p className={`${TEXT.secondary} mb-4`}>{t.errors.pageMessage}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          {t.errors.refreshButton}
        </button>
      </div>
    </div>
  )
}
