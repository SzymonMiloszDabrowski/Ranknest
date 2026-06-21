import { useState, useCallback } from 'react'
import {
  validateListName,
  validateItemName,
  validateRating,
  validateTier,
  validateItemDescription,
} from '@/utils/validation'
import type { ValidationError } from '@/utils/validation'
import type { TierId } from '@/constants'
import { useTranslation } from './useTranslation'

interface ValidationState {
  [key: string]: string | null
}

export const useValidation = () => {
  const [errors, setErrors] = useState<ValidationState>({})
  const { t } = useTranslation()
  const imageTooLargeMessage = t.messages?.validation?.imageTooLarge ?? 'validation.imageTooLarge'

  const translateError = useCallback(
    (error: ValidationError | null): string | null => {
      if (!error) return null

      // Get translated message from translation keys
      const messageKey = error.message
      const parts = messageKey.split('.')

      // Navigate through the translation object
      let translated: unknown = t
      for (const part of parts) {
        translated = (translated as Record<string, unknown>)?.[part]
      }

      return typeof translated === 'string' ? translated : error.message
    },
    [t]
  )

  const clearError = useCallback((field: string) => {
    setErrors((prev) => ({ ...prev, [field]: null }))
  }, [])

  const clearAllErrors = useCallback(() => {
    setErrors({})
  }, [])

  const setError = useCallback((field: string, message: string) => {
    setErrors((prev) => ({ ...prev, [field]: message }))
  }, [])

  // Validation methods
  const validateListNameField = useCallback(
    (name: string): boolean => {
      const error = validateListName(name)
      const translatedError = translateError(error)
      setErrors((prev) => ({ ...prev, listName: translatedError }))
      return error === null
    },
    [translateError]
  )

  const validateItemNameField = useCallback(
    (name: string): boolean => {
      const error = validateItemName(name)
      const translatedError = translateError(error)
      setErrors((prev) => ({ ...prev, itemName: translatedError }))
      return error === null
    },
    [translateError]
  )

  const validateRatingField = useCallback(
    (rating: number): boolean => {
      const error = validateRating(rating)
      const translatedError = translateError(error)
      setErrors((prev) => ({ ...prev, rating: translatedError }))
      return error === null
    },
    [translateError]
  )

  const validateTierField = useCallback(
    (tier: TierId): boolean => {
      const error = validateTier(tier)
      const translatedError = translateError(error)
      setErrors((prev) => ({ ...prev, tier: translatedError }))
      return error === null
    },
    [translateError]
  )

  const validateDescriptionField = useCallback(
    (description: string): boolean => {
      const error = validateItemDescription(description)
      const translatedError = translateError(error)
      setErrors((prev) => ({ ...prev, description: translatedError }))
      return error === null
    },
    [translateError]
  )

  const validateImageSize = useCallback(
    (size: number, maxSize: number = 5 * 1024 * 1024): boolean => {
      if (size > maxSize) {
        const maxSizeMB = String(Math.floor(maxSize / 1024 / 1024))
        setErrors((prev) => ({
          ...prev,
          image: imageTooLargeMessage.replace('{maxSize}', maxSizeMB),
        }))
        return false
      }
      setErrors((prev) => ({ ...prev, image: null }))
      return true
    },
    [imageTooLargeMessage]
  )

  const validateImageType = useCallback((type: string): boolean => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!validTypes.includes(type)) {
      setErrors((prev) => ({
        ...prev,
        image: 'Invalid image type. Use JPG, PNG, GIF, or WebP',
      }))
      return false
    }
    setErrors((prev) => ({ ...prev, image: null }))
    return true
  }, [])

  return {
    errors,
    clearError,
    clearAllErrors,
    setError,
    validateListName: validateListNameField,
    validateItemName: validateItemNameField,
    validateRating: validateRatingField,
    validateTier: validateTierField,
    validateDescription: validateDescriptionField,
    validateImageSize,
    validateImageType,
  }
}
