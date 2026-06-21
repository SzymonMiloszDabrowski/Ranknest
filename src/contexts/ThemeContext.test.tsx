import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, renderHook } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { useTheme } from '@/hooks/useTheme'

const mockMatchMedia = (matches: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

// Helper komponent wyświetlający stan i udostępniający przyciski sterujące
const ThemeDisplay = () => {
  const { theme, toggleTheme, setTheme, background, setBackground } = useTheme()
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="background">{background}</span>
      <button onClick={toggleTheme}>Toggle</button>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
      <button onClick={() => setTheme('light')}>Set Light</button>
      <button onClick={() => setBackground('midnight-gradient')}>Dark BG</button>
      <button onClick={() => setBackground('sunset-gradient')}>Light BG</button>
    </div>
  )
}

const renderWithProvider = () =>
  render(
    <ThemeProvider>
      <ThemeDisplay />
    </ThemeProvider>
  )

describe('ThemeContext — inicjalizacja', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.body.className = ''
    mockMatchMedia(false)
  })

  it('używa domyślnego motywu gdy brak wpisu w localStorage', () => {
    renderWithProvider()
    const theme = screen.getByTestId('theme').textContent
    expect(['light', 'dark']).toContain(theme)
  })

  it('wczytuje motyw z localStorage', () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    expect(screen.getByTestId('theme').textContent).toBe('dark')
  })

  it('wczytuje motyw jasny z localStorage', () => {
    localStorage.setItem('theme', 'light')
    renderWithProvider()
    expect(screen.getByTestId('theme').textContent).toBe('light')
  })

  it('ignoruje niepoprawną wartość motywu z localStorage', () => {
    localStorage.setItem('theme', 'rainbow')
    renderWithProvider()
    const theme = screen.getByTestId('theme').textContent
    expect(['light', 'dark']).toContain(theme)
  })
})

describe('ThemeContext — setTheme / toggleTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    mockMatchMedia(false)
  })

  it('setTheme switches to dark', async () => {
    localStorage.setItem('theme', 'light')
    renderWithProvider()
    await userEvent.click(screen.getByText('Set Dark'))
    expect(screen.getByTestId('theme').textContent).toBe('dark')
  })

  it('setTheme switches to light', async () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    await userEvent.click(screen.getByText('Set Light'))
    expect(screen.getByTestId('theme').textContent).toBe('light')
  })

  it('toggleTheme switches from light to dark', async () => {
    localStorage.setItem('theme', 'light')
    renderWithProvider()
    await userEvent.click(screen.getByText('Toggle'))
    expect(screen.getByTestId('theme').textContent).toBe('dark')
  })

  it('toggleTheme switches from dark to light', async () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    await userEvent.click(screen.getByText('Toggle'))
    expect(screen.getByTestId('theme').textContent).toBe('light')
  })

  it('persists the theme to localStorage after a change', async () => {
    localStorage.setItem('theme', 'light')
    renderWithProvider()
    await userEvent.click(screen.getByText('Set Dark'))
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('adds the "dark" class to <html> when theme is dark', async () => {
    localStorage.setItem('theme', 'light')
    renderWithProvider()
    await userEvent.click(screen.getByText('Set Dark'))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('removes the "dark" class from <html> when theme is light', async () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    await userEvent.click(screen.getByText('Set Light'))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})

describe('ThemeContext — background', () => {
  beforeEach(() => {
    localStorage.clear()
    document.body.className = ''
    document.documentElement.className = ''
    mockMatchMedia(false)
  })

  it('loads background from localStorage', () => {
    localStorage.setItem('background', 'midnight-gradient')
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    expect(screen.getByTestId('background').textContent).toBe('midnight-gradient')
  })

  it('setBackground changes the active background', async () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    await userEvent.click(screen.getByText('Dark BG'))
    expect(screen.getByTestId('background').textContent).toBe('midnight-gradient')
  })

  it('persists background to localStorage', async () => {
    localStorage.setItem('theme', 'dark')
    renderWithProvider()
    await userEvent.click(screen.getByText('Dark BG'))
    expect(localStorage.getItem('background')).toBe('midnight-gradient')
  })

  it('auto-switches background to a dark-compatible one when switching to dark theme', async () => {
    localStorage.setItem('theme', 'light')
    localStorage.setItem('background', 'sunset-gradient')
    renderWithProvider()

    await userEvent.click(screen.getByText('Set Dark'))

    const bg = screen.getByTestId('background').textContent
    expect(['violet-gradient', 'midnight-gradient', 'dark-solid']).toContain(bg)
  })

  it('auto-switches background to a light-compatible one when switching to light theme', async () => {
    localStorage.setItem('theme', 'dark')
    localStorage.setItem('background', 'violet-gradient')
    renderWithProvider()

    await userEvent.click(screen.getByText('Set Light'))

    const bg = screen.getByTestId('background').textContent
    expect(['sunset-gradient', 'lavender-gradient', 'blue-solid']).toContain(bg)
  })
})

describe('ThemeContext — system dark preference', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
    document.body.className = ''
  })

  it('defaults to dark theme when system prefers dark and localStorage is empty', () => {
    mockMatchMedia(true) // system prefers dark
    renderWithProvider()
    expect(screen.getByTestId('theme').textContent).toBe('dark')
  })
})

describe('useTheme — outside provider', () => {
  it('throws when used outside ThemeProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useTheme())).toThrow('useTheme must be used within ThemeProvider')
    spy.mockRestore()
  })
})
