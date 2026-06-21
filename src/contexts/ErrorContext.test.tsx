import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ErrorProvider, useError } from '@/contexts/ErrorContext'

// Helper component that exposes the context API via UI
const ErrorDisplay = () => {
  const { error, showError, clearError } = useError()
  return (
    <div>
      <span data-testid="message">{error?.message ?? ''}</span>
      <span data-testid="has-error">{error ? 'yes' : 'no'}</span>
      <button onClick={() => showError('Something went wrong')}>Show Error</button>
      <button onClick={() => showError('Another error')}>Show Another</button>
      <button onClick={clearError}>Clear</button>
    </div>
  )
}

const renderWithProvider = () =>
  render(
    <ErrorProvider>
      <ErrorDisplay />
    </ErrorProvider>
  )

describe('ErrorContext — initial state', () => {
  it('has no error on mount', () => {
    renderWithProvider()
    expect(screen.getByTestId('has-error').textContent).toBe('no')
    expect(screen.getByTestId('message').textContent).toBe('')
  })
})

describe('ErrorContext — showError', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('sets the error message after showError is called', () => {
    renderWithProvider()
    fireEvent.click(screen.getByText('Show Error'))
    expect(screen.getByTestId('has-error').textContent).toBe('yes')
    expect(screen.getByTestId('message').textContent).toBe('Something went wrong')
  })

  it('replaces a previous error with the new one', () => {
    renderWithProvider()
    fireEvent.click(screen.getByText('Show Error'))
    fireEvent.click(screen.getByText('Show Another'))
    expect(screen.getByTestId('message').textContent).toBe('Another error')
  })

  it('auto-clears the error after 5 seconds', () => {
    renderWithProvider()
    fireEvent.click(screen.getByText('Show Error'))
    expect(screen.getByTestId('has-error').textContent).toBe('yes')

    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.getByTestId('has-error').textContent).toBe('no')
  })

  it('does not auto-clear before 5 seconds have passed', () => {
    renderWithProvider()
    fireEvent.click(screen.getByText('Show Error'))

    act(() => {
      vi.advanceTimersByTime(4999)
    })

    expect(screen.getByTestId('has-error').textContent).toBe('yes')
  })
})

describe('ErrorContext — clearError', () => {
  it('clears the error immediately', async () => {
    renderWithProvider()
    await userEvent.click(screen.getByText('Show Error'))
    expect(screen.getByTestId('has-error').textContent).toBe('yes')

    await userEvent.click(screen.getByText('Clear'))
    expect(screen.getByTestId('has-error').textContent).toBe('no')
    expect(screen.getByTestId('message').textContent).toBe('')
  })

  it('does not throw when called with no active error', async () => {
    renderWithProvider()
    await expect(userEvent.click(screen.getByText('Clear'))).resolves.not.toThrow()
    expect(screen.getByTestId('has-error').textContent).toBe('no')
  })
})

describe('ErrorContext — error object', () => {
  it('error includes a timestamp', async () => {
    const before = Date.now()
    renderWithProvider()
    await userEvent.click(screen.getByText('Show Error'))

    // Re-render to access the raw context value via a hook directly
    const { result } = await import('@testing-library/react').then((m) =>
      Promise.resolve(
        m.renderHook(() => useError(), {
          wrapper: ({ children }) => <ErrorProvider>{children}</ErrorProvider>,
        })
      )
    )

    act(() => {
      result.current.showError('test')
    })

    expect(result.current.error?.timestamp).toBeGreaterThanOrEqual(before)
    expect(result.current.error?.timestamp).toBeLessThanOrEqual(Date.now())
  })
})

describe('useError — outside provider', () => {
  it('throws when used outside ErrorProvider', () => {
    // Suppress React's error boundary console output
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ErrorDisplay />)).toThrow()
    spy.mockRestore()
  })
})
