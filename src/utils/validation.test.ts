import { describe, it, expect } from 'vitest'
import {
  validateListName,
  validateItemName,
  validateRating,
  validateTier,
} from '@/utils/validation'
import { VALIDATION } from '@/constants'

describe('validateListName', () => {
  it('returns null for a valid name', () => {
    expect(validateListName('My list')).toBeNull()
  })

  it('returns an error when the name is empty', () => {
    const error = validateListName('')
    expect(error).not.toBeNull()
    expect(error?.field).toBe('listName')
    expect(error?.message).toBe('validation.listNameEmpty')
  })

  it('returns an error when the name consists only of whitespace', () => {
    expect(validateListName('   ')).not.toBeNull()
  })

  it('returns null for a name at maximum length', () => {
    const maxName = 'a'.repeat(VALIDATION.MAX_LIST_NAME_LENGTH)
    expect(validateListName(maxName)).toBeNull()
  })

  it('returns an error when the name exceeds maximum length', () => {
    const tooLong = 'a'.repeat(VALIDATION.MAX_LIST_NAME_LENGTH + 1)
    const error = validateListName(tooLong)
    expect(error).not.toBeNull()
    expect(error?.message).toBe('validation.listNameTooLong')
  })

  it('trims whitespace before validation', () => {
    expect(validateListName('  valid  ')).toBeNull()
  })

  it('returns an error when the name is empty after trimming', () => {
    expect(validateListName('\t\n')).not.toBeNull()
  })
})

describe('validateItemName', () => {
  it('returns null for a valid item name', () => {
    expect(validateItemName('Film')).toBeNull()
  })

  it('returns an error when the name is empty', () => {
    const error = validateItemName('')
    expect(error).not.toBeNull()
    expect(error?.field).toBe('itemName')
    expect(error?.message).toBe('validation.nameEmpty')
  })

  it('returns an error when the name is only spaces', () => {
    expect(validateItemName('   ')).not.toBeNull()
  })

  it('returns null for a name at maximum length', () => {
    const maxName = 'a'.repeat(VALIDATION.MAX_ITEM_NAME_LENGTH)
    expect(validateItemName(maxName)).toBeNull()
  })

  it('returns an error when the name exceeds MAX_ITEM_NAME_LENGTH', () => {
    const tooLong = 'a'.repeat(VALIDATION.MAX_ITEM_NAME_LENGTH + 1)
    const error = validateItemName(tooLong)
    expect(error).not.toBeNull()
    expect(error?.message).toBe('validation.nameTooLong')
  })

  it('trims whitespace before validation', () => {
    expect(validateItemName('  Good film  ')).toBeNull()
  })
})

describe('validateRating', () => {
  it('returns null for the minimum value (0)', () => {
    expect(validateRating(0)).toBeNull()
  })

  it('returns null for the maximum value (10)', () => {
    expect(validateRating(10)).toBeNull()
  })

  it('returns null for an intermediate value', () => {
    expect(validateRating(5)).toBeNull()
    expect(validateRating(7.5)).toBeNull()
  })

  it('returns an error for a value below the minimum', () => {
    const error = validateRating(-1)
    expect(error).not.toBeNull()
    expect(error?.field).toBe('rating')
    expect(error?.message).toBe('validation.ratingInvalid')
  })

  it('returns an error for a value above the maximum', () => {
    const error = validateRating(11)
    expect(error).not.toBeNull()
    expect(error?.message).toBe('validation.ratingInvalid')
  })

  it('returns an error for NaN', () => {
    const error = validateRating(NaN)
    expect(error).not.toBeNull()
    expect(error?.message).toBe('validation.ratingInvalid')
  })
})

describe('validateTier', () => {
  it('returns null for every valid tier ID', () => {
    const validTiers = ['S', 'A', 'B', 'C', 'D', 'E', 'F'] as const
    for (const tier of validTiers) {
      expect(validateTier(tier)).toBeNull()
    }
  })

  it('returns an error for an invalid tier ID', () => {
    // @ts-expect-error - testing invalid value
    const error = validateTier('X')
    expect(error).not.toBeNull()
    expect(error?.field).toBe('tier')
    expect(error?.message).toBe('validation.tierInvalid')
  })

  it('returns an error for an empty string', () => {
    // @ts-expect-error - testing invalid value
    const error = validateTier('')
    expect(error).not.toBeNull()
  })

  it('returns an error for a lowercase tier ID', () => {
    // @ts-expect-error - testing case sensitivity
    const error = validateTier('s')
    expect(error).not.toBeNull()
  })
})
