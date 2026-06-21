import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggler } from '@/components/ThemeToggler'

const mockSetTheme = vi.fn()

// Mock hooks
vi.mock('@/hooks/useTheme', () => ({
  useTheme: vi.fn(() => ({
    theme: 'light',
    setTheme: mockSetTheme,
  })),
}))

vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: {
      theme: {
        selection: 'Theme selection',
        lightMode: 'Light mode',
        darkMode: 'Dark mode',
      },
    },
  }),
}))

describe('ThemeToggler', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders theme toggle with both options', () => {
    render(<ThemeToggler />)

    // Check if both light and dark mode inputs are present
    const lightInput = screen.getByRole('radio', { name: /light mode/i })
    const darkInput = screen.getByRole('radio', { name: /dark mode/i })

    expect(lightInput).toBeInTheDocument()
    expect(darkInput).toBeInTheDocument()
  })

  it('has light theme selected by default', () => {
    render(<ThemeToggler />)

    const lightInput = screen.getByRole('radio', { name: /light mode/i })
    expect(lightInput).toBeChecked()
  })

  it('renders with correct accessibility attributes', () => {
    render(<ThemeToggler />)

    const fieldset = screen.getByRole('group')
    expect(fieldset).toBeInTheDocument()
  })

  it('calls setTheme with "dark" when the dark mode radio is selected', async () => {
    render(<ThemeToggler />)
    await userEvent.click(screen.getByRole('radio', { name: /dark mode/i }))
    expect(mockSetTheme).toHaveBeenCalledWith('dark')
  })

  it('calls setTheme with "light" when the light mode radio is selected', async () => {
    const { useTheme } = await import('@/hooks/useTheme')
    vi.mocked(useTheme).mockReturnValueOnce({
      theme: 'dark',
      setTheme: mockSetTheme,
      toggleTheme: vi.fn(),
      background: 'violet-gradient',
      setBackground: vi.fn(),
    })
    render(<ThemeToggler />)
    await userEvent.click(screen.getByRole('radio', { name: /light mode/i }))
    expect(mockSetTheme).toHaveBeenCalledWith('light')
  })
})
