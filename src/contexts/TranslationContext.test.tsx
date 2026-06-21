import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, renderHook } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TranslationProvider } from '@/contexts/TranslationContext'
import { useTranslation } from '@/hooks/useTranslation'

// Helper — komponent wyświetlający aktualny język i pozwalający go zmienić
const LanguageDisplay = () => {
  const { language, setLanguage, t } = useTranslation()
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="save-label">{t.common.actions.save}</span>
      <button onClick={() => setLanguage('en')}>Switch to EN</button>
      <button onClick={() => setLanguage('de')}>Switch to DE</button>
    </div>
  )
}

const renderWithProvider = () =>
  render(
    <TranslationProvider>
      <LanguageDisplay />
    </TranslationProvider>
  )

describe('TranslationContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('defaults to Polish when localStorage has no entry', () => {
    renderWithProvider()
    expect(screen.getByTestId('language').textContent).toBe('pl')
  })

  it('loads language from localStorage on init', () => {
    localStorage.setItem('language', 'en')
    renderWithProvider()
    expect(screen.getByTestId('language').textContent).toBe('en')
  })

  it('ignores an invalid language in localStorage and falls back to pl', () => {
    localStorage.setItem('language', 'xx')
    renderWithProvider()
    expect(screen.getByTestId('language').textContent).toBe('pl')
  })

  it('changes language after calling setLanguage', async () => {
    renderWithProvider()
    await userEvent.click(screen.getByText('Switch to EN'))
    expect(screen.getByTestId('language').textContent).toBe('en')
  })

  it('persists the new language to localStorage', async () => {
    renderWithProvider()
    await userEvent.click(screen.getByText('Switch to DE'))
    expect(localStorage.getItem('language')).toBe('de')
  })

  it('provides translations matching the selected language', async () => {
    localStorage.setItem('language', 'pl')
    renderWithProvider()
    expect(screen.getByTestId('save-label').textContent).toBe('Zapisz')
  })

  it('updates translations after a language change', async () => {
    renderWithProvider()
    const before = screen.getByTestId('save-label').textContent

    await userEvent.click(screen.getByText('Switch to EN'))
    const after = screen.getByTestId('save-label').textContent

    expect(after).not.toBe(before)
    expect(after).toBe('Save')
  })
})

describe('useTranslation — outside provider', () => {
  it('throws when used outside TranslationProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useTranslation())).toThrow(
      'useTranslation must be used within TranslationProvider'
    )
    spy.mockRestore()
  })
})
