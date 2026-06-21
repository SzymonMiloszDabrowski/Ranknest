import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider, TranslationProvider, ErrorProvider } from '@/contexts'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ErrorFallback } from '@/components/ErrorFallback'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TranslationProvider>
        <ErrorBoundary fallback={<ErrorFallback />}>
          <ErrorProvider>
            <App />
          </ErrorProvider>
        </ErrorBoundary>
      </TranslationProvider>
    </ThemeProvider>
  </StrictMode>
)
