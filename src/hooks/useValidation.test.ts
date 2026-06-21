import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useValidation } from '@/hooks/useValidation'
import { useTranslation } from '@/hooks/useTranslation'

const mockT = {
  messages: {
    validation: {
      nameEmpty: 'Name cannot be empty',
      nameTooLong: 'Name cannot be longer than 200 characters',
      ratingInvalid: 'Rating must be a number from 0 to 10',
      tierInvalid: 'Invalid tier',
      listNameEmpty: 'List name cannot be empty',
      listNameTooLong: 'List name cannot be longer than 100 characters',
      imageTooLarge: 'Image size must be less than {maxSize} MB',
    },
  },
  validation: {
    listNameEmpty: 'List name cannot be empty',
    listNameTooLong: 'List name cannot be longer than 100 characters',
    nameEmpty: 'Name cannot be empty',
    nameTooLong: 'Name cannot be longer than 200 characters',
    ratingInvalid: 'Rating must be a number from 0 to 10',
    tierInvalid: 'Invalid tier',
  },
}

// Mock useTranslation with a simple en-like translation object
vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: vi.fn(() => ({ t: mockT })),
}))

describe('useValidation — validateListName', () => {
  it('returns true and no error for a valid name', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateListName('My list')
    })
    expect(isValid!).toBe(true)
    expect(result.current.errors['listName']).toBeNull()
  })

  it('returns false and an error for an empty name', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateListName('')
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['listName']).toBeTruthy()
  })

  it('returns false for a name that is too long', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateListName('a'.repeat(101))
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['listName']).toBeTruthy()
  })
})

describe('useValidation — validateItemName', () => {
  it('returns true for a valid item name', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateItemName('Film')
    })
    expect(isValid!).toBe(true)
    expect(result.current.errors['itemName']).toBeNull()
  })

  it('returns false for an empty item name', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateItemName('')
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['itemName']).toBeTruthy()
  })
})

describe('useValidation — validateRating', () => {
  it('returns true for a rating in the 0–10 range', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateRating(7)
    })
    expect(isValid!).toBe(true)
    expect(result.current.errors['rating']).toBeNull()
  })

  it('returns false for a rating outside the range', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateRating(15)
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['rating']).toBeTruthy()
  })
})

describe('useValidation — validateTier', () => {
  it('returns true for a valid tier ID', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateTier('S')
    })
    expect(isValid!).toBe(true)
    expect(result.current.errors['tier']).toBeNull()
  })

  it('returns false for an invalid tier ID', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      // @ts-expect-error - testing invalid value
      isValid = result.current.validateTier('Z')
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['tier']).toBeTruthy()
  })
})

describe('useValidation — validateImageSize', () => {
  it('returns true when size is within the limit', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateImageSize(1 * 1024 * 1024) // 1 MB
    })
    expect(isValid!).toBe(true)
    expect(result.current.errors['image']).toBeNull()
  })

  it('returns false when size exceeds the limit', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateImageSize(10 * 1024 * 1024, 5 * 1024 * 1024)
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['image']).toBeTruthy()
  })

  it('error message contains the limit in MB', () => {
    const { result } = renderHook(() => useValidation())
    act(() => {
      result.current.validateImageSize(10 * 1024 * 1024, 5 * 1024 * 1024)
    })
    expect(result.current.errors['image']).toContain('5')
  })
})

describe('useValidation — validateImageType', () => {
  it('returns true for a supported MIME type', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateImageType('image/jpeg')
    })
    expect(isValid!).toBe(true)
  })

  it('returns false for an unsupported MIME type', () => {
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateImageType('image/bmp')
    })
    expect(isValid!).toBe(false)
    expect(result.current.errors['image']).toBeTruthy()
  })
})

describe('useValidation — clearError / clearAllErrors', () => {
  it('clearError removes the error for a specific field', () => {
    const { result } = renderHook(() => useValidation())
    act(() => {
      result.current.validateListName('')
    })
    expect(result.current.errors['listName']).toBeTruthy()
    act(() => {
      result.current.clearError('listName')
    })
    expect(result.current.errors['listName']).toBeNull()
  })

  it('clearAllErrors removes all errors', () => {
    const { result } = renderHook(() => useValidation())
    act(() => {
      result.current.validateListName('')
      result.current.validateItemName('')
    })
    act(() => {
      result.current.clearAllErrors()
    })
    expect(result.current.errors).toEqual({})
  })

  it('setError sets a custom error message', () => {
    const { result } = renderHook(() => useValidation())
    act(() => {
      result.current.setError('custom', 'Custom error message')
    })
    expect(result.current.errors['custom']).toBe('Custom error message')
  })
})

describe('useValidation — translateError fallback', () => {
  it('falls back to the raw error key when the translation key is not found', () => {
    vi.mocked(useTranslation).mockReturnValueOnce({
      t: {} as any,
      language: 'en',
      setLanguage: vi.fn(),
    })
    const { result } = renderHook(() => useValidation())
    let isValid: boolean
    act(() => {
      isValid = result.current.validateListName('')
    })
    expect(isValid!).toBe(false)
    // Should fall back to the raw translation key because t.validation is missing
    expect(result.current.errors['listName']).toBe('validation.listNameEmpty')
  })
})
