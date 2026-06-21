import { createContext, useState, useEffect, useMemo, useCallback } from 'react'
import type { ReactNode } from 'react'
import { pl, en, es, de, fr, it, pt, ua } from '@/constants/translations'
import type { Language, Translation } from '@/types'

interface TranslationContextType {
  t: Translation
  language: Language
  setLanguage: (lang: Language) => void
}

const translations: Record<Language, Translation> = {
  pl,
  en,
  es,
  de,
  fr,
  it,
  pt,
  ua,
}

// eslint-disable-next-line react-refresh/only-export-components
export const TranslationContext = createContext<TranslationContextType | null>(null)

interface TranslationProviderProps {
  children: ReactNode
}

const isValidLanguage = (lang: string): lang is Language => {
  return ['pl', 'en', 'es', 'de', 'fr', 'it', 'pt', 'ua'].includes(lang)
}

export const TranslationProvider = ({ children }: TranslationProviderProps) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language')
    return saved && isValidLanguage(saved) ? saved : 'pl'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
  }, [])

  const value = useMemo<TranslationContextType>(
    () => ({
      t: translations[language],
      language,
      setLanguage,
    }),
    [language, setLanguage]
  )

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>
}
