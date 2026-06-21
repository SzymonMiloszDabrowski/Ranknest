import { createContext, useState, useCallback, useContext, type ReactNode } from 'react'

export interface AppError {
  message: string
  timestamp: number
}

interface ErrorContextType {
  error: AppError | null
  showError: (message: string) => void
  clearError: () => void
}

// eslint-disable-next-line react-refresh/only-export-components
export const ErrorContext = createContext<ErrorContextType | null>(null)

interface ErrorProviderProps {
  children: ReactNode
}

export const ErrorProvider = ({ children }: ErrorProviderProps) => {
  const [error, setError] = useState<AppError | null>(null)

  const showError = useCallback((message: string) => {
    setError({ message, timestamp: Date.now() })
    setTimeout(() => setError(null), 5000)
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useError = (): ErrorContextType => {
  const ctx = useContext(ErrorContext)
  if (!ctx) throw new Error('useError must be used inside ErrorProvider')
  return ctx
}
