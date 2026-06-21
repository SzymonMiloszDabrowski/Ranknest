import { useState, useRef } from 'react'
import type { FormEvent } from 'react'
import type { RatingItem } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { useValidation } from '@/hooks/useValidation'
import { Input, Button, Label } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import { RatingInput } from '@/ui/RatingInput'

interface RatingAddItemFormProps {
  maxId: number
  onAdd: (item: RatingItem) => void
  onClose: () => void
}

export const RatingAddItemForm = ({ maxId, onAdd, onClose }: RatingAddItemFormProps) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [rating, setRating] = useState(5)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const { t } = useTranslation()
  const {
    errors,
    validateItemName,
    validateRating,
    validateDescription,
    clearError,
    clearAllErrors,
  } = useValidation()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    clearAllErrors()

    const isNameValid = validateItemName(name)
    const isDescriptionValid = validateDescription(description)
    const isRatingValid = validateRating(Number(rating))

    if (!isNameValid || !isDescriptionValid || !isRatingValid) {
      return
    }

    const newItem: RatingItem = {
      id: maxId + 1,
      name: name.trim(),
      ...(description.trim() && { description: description.trim() }),
      rating: Number(rating),
      createdAt: Date.now(),
    }

    onAdd(newItem)
    setName('')
    setDescription('')
    setRating(5)
    clearAllErrors()
    nameInputRef.current?.focus()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Label htmlFor="new-item-name">{t.form.labels.nameWithColon}</Label>
      <Input
        id="new-item-name"
        ref={nameInputRef}
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          clearError('itemName')
        }}
        autoFocus
      />
      <ErrorMessage message={errors['itemName'] ?? null} />

      <Label htmlFor="new-item-description">{t.form.labels.descriptionWithColon}</Label>
      <Input
        id="new-item-description"
        type="text"
        value={description}
        onChange={(e) => {
          setDescription(e.target.value)
          clearError('description')
        }}
        maxLength={160}
        placeholder={t.form.labels.descriptionPlaceholder}
      />
      <ErrorMessage message={errors['description'] ?? null} />

      <Label htmlFor="new-item-rating">{t.form.labels.ratingWithColon}</Label>
      <RatingInput
        id="new-item-rating"
        value={rating}
        onChange={(val) => {
          setRating(val)
          clearError('rating')
        }}
      />
      <ErrorMessage message={errors['rating'] ?? null} />

      <Button type="submit" onClick={onClose}>
        {t.common.actions.add}
      </Button>
    </form>
  )
}
