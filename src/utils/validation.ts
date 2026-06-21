import { VALIDATION } from '@/constants'
import { TIERS, type TierId } from '@/constants'

export interface ValidationError {
  field: string
  message: string
}

export const validateListName = (name: string): ValidationError | null => {
  const trimmed = name.trim()

  if (trimmed.length < VALIDATION.MIN_LIST_NAME_LENGTH) {
    return { field: 'listName', message: 'validation.listNameEmpty' }
  }

  if (trimmed.length > VALIDATION.MAX_LIST_NAME_LENGTH) {
    return { field: 'listName', message: 'validation.listNameTooLong' }
  }

  return null
}

export const validateItemName = (name: string): ValidationError | null => {
  const trimmed = name.trim()

  if (trimmed.length < VALIDATION.MIN_ITEM_NAME_LENGTH) {
    return { field: 'itemName', message: 'validation.nameEmpty' }
  }

  if (trimmed.length > VALIDATION.MAX_ITEM_NAME_LENGTH) {
    return { field: 'itemName', message: 'validation.nameTooLong' }
  }

  return null
}

export const validateRating = (rating: number): ValidationError | null => {
  if (isNaN(rating)) {
    return { field: 'rating', message: 'validation.ratingInvalid' }
  }

  if (rating < VALIDATION.MIN_RATING || rating > VALIDATION.MAX_RATING) {
    return { field: 'rating', message: 'validation.ratingInvalid' }
  }

  return null
}

export const validateTier = (tier: TierId | null): ValidationError | null => {
  if (tier === null) return null
  if (!TIERS.some((t) => t.id === tier)) {
    return { field: 'tier', message: 'validation.tierInvalid' }
  }

  return null
}

export const validateItemDescription = (description: string): ValidationError | null => {
  if (description.length > VALIDATION.MAX_ITEM_DESCRIPTION_LENGTH) {
    return { field: 'description', message: 'validation.descriptionTooLong' }
  }

  return null
}
