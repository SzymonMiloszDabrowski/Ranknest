import { useState, useRef } from 'react'
import type { FormEvent } from 'react'
import type { TierItem } from '@/types'
import type { TierId } from '@/constants'
import { useTranslation } from '@/hooks/useTranslation'
import { Input, Button, Label, TierInput, FileInput, ToggleSwitch } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import { validateItemName } from '@/utils/validation'
import { compressImage, getAllowedFormatsText } from '@/utils/imageCompression'

interface TierAddItemFormProps {
  maxId: number
  onAdd: (item: TierItem) => void
  onClose: () => void
  availableTiers?: TierId[]
}

export const TierAddItemForm = ({
  maxId,
  onAdd,
  onClose,
  availableTiers,
}: TierAddItemFormProps) => {
  const [name, setName] = useState('')
  const [assignTier, setAssignTier] = useState(false)
  const [tier, setTier] = useState<TierId | null>(null)
  const [nameError, setNameError] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [image, setImage] = useState<string | null>(null)
  const [isCompressing, setIsCompressing] = useState(false)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const { t } = useTranslation()

  const handleRemoveImage = () => {
    setImage(null)
    setImageError(null)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setNameError(null)

    const nameValidationError = validateItemName(name)
    if (nameValidationError) {
      setNameError(
        t.messages.validation[
          nameValidationError.message.split('.')[1] as keyof typeof t.messages.validation
        ]
      )
      return
    }

    const newItem: TierItem = {
      id: maxId + 1,
      name: name.trim(),
      tier: assignTier ? tier : null,
      priority: 0,
      createdAt: Date.now(),
      ...(image && { image }),
    }

    onAdd(newItem)
    setName('')
    setAssignTier(false)
    setTier(null)
    setImage(null)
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
          setNameError(null)
        }}
        autoFocus
      />
      <ErrorMessage message={nameError} />

      <div className="space-y-2">
        <Label htmlFor="new-item-image">{t.tierList.imageLabel}</Label>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {t.tierList.imageFormats} {getAllowedFormatsText()}. {t.tierList.imageMaxSize}{' '}
          {t.tierList.imageResize}
        </p>
        <FileInput
          id="new-item-image"
          accept=".jpg,.jpeg,.png,.webp,.svg"
          onFileChange={async (file) => {
            if (!file) return
            setImageError(null)
            setIsCompressing(true)
            try {
              const compressedImage = await compressImage(file, 150)
              setImage(compressedImage)
            } catch (error) {
              setImageError(error instanceof Error ? error.message : 'Failed to process image')
              setImage(null)
            } finally {
              setIsCompressing(false)
            }
          }}
          disabled={isCompressing}
          previewImage={image}
          onRemoveImage={handleRemoveImage}
        />
        {isCompressing && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{t.tierList.imageCompressing}</p>
        )}
        <ErrorMessage message={imageError} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Label>{t.tierList.assignTierNow}</Label>
          <ToggleSwitch
            name="assign-tier"
            legend={t.tierList.assignTierNow}
            value={assignTier ? 'yes' : 'no'}
            onChange={(v) => {
              setAssignTier(v === 'yes')
              if (v === 'no') setTier(null)
            }}
            size="sm"
            options={[
              { value: 'no', label: t.common.toggle.no },
              { value: 'yes', label: t.common.toggle.yes },
            ]}
          />
        </div>

        {assignTier && (
          <TierInput
            id="new-item-tier"
            value={tier}
            onChange={setTier}
            {...(availableTiers && { availableTiers })}
          />
        )}
      </div>

      <Button type="submit" onClick={onClose}>
        {t.common.actions.add}
      </Button>
    </form>
  )
}
