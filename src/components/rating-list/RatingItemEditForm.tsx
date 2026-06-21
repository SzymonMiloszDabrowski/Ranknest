import { useState } from 'react'
import type { RatingItem } from '@/types'
import { useTranslation } from '@/hooks/useTranslation'
import { Input, Button, Label } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import { RatingInput } from '@/ui/RatingInput'
import { validateItemName, validateRating, validateItemDescription } from '@/utils/validation'

interface RatingItemEditFormProps {
  item: RatingItem
  onSave: (item: RatingItem) => void
  onCancel: () => void
}

export const RatingItemEditForm = ({ item, onSave, onCancel }: RatingItemEditFormProps) => {
  const [editName, setEditName] = useState(item.name)
  const [editDescription, setEditDescription] = useState(item.description ?? '')
  const [editRating, setEditRating] = useState(item.rating)
  const [nameError, setNameError] = useState<string | null>(null)
  const [descriptionError, setDescriptionError] = useState<string | null>(null)
  const [ratingError, setRatingError] = useState<string | null>(null)
  const { t } = useTranslation()

  const handleSave = () => {
    setNameError(null)
    setDescriptionError(null)
    setRatingError(null)

    const nameValidationError = validateItemName(editName)
    if (nameValidationError) {
      setNameError(
        t.messages.validation[
          nameValidationError.message.split('.')[1] as keyof typeof t.messages.validation
        ]
      )
      return
    }

    const descValidationError = validateItemDescription(editDescription)
    if (descValidationError) {
      setDescriptionError(t.messages.validation.descriptionTooLong)
      return
    }

    const ratingNum = Number(editRating)
    const ratingValidationError = validateRating(ratingNum)
    if (ratingValidationError) {
      setRatingError(t.messages.validation.ratingInvalid)
      return
    }

    const description = editDescription.trim()

    onSave({
      ...item,
      name: editName.trim(),
      ...(description ? { description } : {}),
      rating: ratingNum,
    })
  }

  return (
    <div className="space-y-3">
      <Label htmlFor={`edit-name-${item.id}`}>{t.form.labels.nameWithColon}</Label>
      <Input
        id={`edit-name-${item.id}`}
        type="text"
        value={editName}
        onChange={(e) => {
          setEditName(e.target.value)
          setNameError(null)
        }}
        autoFocus
      />
      <ErrorMessage message={nameError} />

      <Label htmlFor={`edit-description-${item.id}`}>{t.form.labels.descriptionWithColon}</Label>
      <Input
        id={`edit-description-${item.id}`}
        type="text"
        value={editDescription}
        onChange={(e) => {
          setEditDescription(e.target.value)
          setDescriptionError(null)
        }}
        maxLength={160}
        placeholder={t.form.labels.descriptionPlaceholder}
      />
      <ErrorMessage message={descriptionError} />

      <Label htmlFor={`edit-rating-${item.id}`}>{t.form.labels.ratingWithColon}</Label>
      <RatingInput
        value={editRating}
        onChange={(val) => {
          setEditRating(val)
          setRatingError(null)
        }}
        id={`edit-rating-${item.id}`}
      />
      <ErrorMessage message={ratingError} />

      <div className="flex gap-2">
        <Button variant="success" onClick={handleSave} className="px-3 py-1.5">
          {t.common.actions.save}
        </Button>
        <Button variant="secondary" onClick={onCancel} className="px-3 py-1.5">
          {t.common.actions.cancel}
        </Button>
      </div>
    </div>
  )
}
