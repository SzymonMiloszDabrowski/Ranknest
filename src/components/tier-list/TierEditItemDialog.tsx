import { useState, forwardRef, useImperativeHandle, useRef, useEffect } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import type { TierItem } from '@/types'
import type { TierId } from '@/constants'
import { useTranslation } from '@/hooks/useTranslation'
import { Input, Button, Label, TierInput, FileInput } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import { validateItemName, validateTier } from '@/utils/validation'
import { compressImage, getAllowedFormatsText } from '@/utils/imageCompression'
import { TEXT } from '@/ui/styles'

interface TierEditItemDialogProps {
  item: TierItem | null
  onSave: (item: TierItem) => void
  onClose: () => void
  availableTiers?: TierId[]
}

export interface TierEditItemDialogHandle {
  open: () => void
  close: () => void
}

export const TierEditItemDialog = forwardRef<TierEditItemDialogHandle, TierEditItemDialogProps>(
  ({ item, onSave, onClose, availableTiers }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)
    const [name, setName] = useState(item?.name ?? '')
    const [tier, setTier] = useState<TierId | null>(item?.tier ?? null)
    const [nameError, setNameError] = useState<string | null>(null)
    const [tierError, setTierError] = useState<string | null>(null)
    const [imageError, setImageError] = useState<string | null>(null)
    const [image, setImage] = useState<string | null>(item?.image ?? null)
    const [isCompressing, setIsCompressing] = useState(false)
    const { t } = useTranslation()

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    // Reset form when item changes
    useEffect(() => {
      if (item) {
        setName(item.name)
        setTier(item.tier ?? null)
        setImage(item.image ?? null)
      }
    }, [item])

    const handleRemoveImage = () => {
      setImage(null)
      setImageError(null)
    }

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      if (!item) return

      setNameError(null)
      setTierError(null)

      const nameValidationError = validateItemName(name)
      if (nameValidationError) {
        setNameError(
          t.messages.validation[
            nameValidationError.message.split('.')[1] as keyof typeof t.messages.validation
          ]
        )
        return
      }

      const tierValidationError = validateTier(tier)
      if (tierValidationError) {
        setTierError(t.messages.validation.tierInvalid)
        return
      }

      const { image: _img, ...itemWithoutImage } = item
      const updatedItem: TierItem = {
        ...itemWithoutImage,
        name: name.trim(),
        tier: tier!,
        ...(image != null ? { image } : {}),
      }

      onSave(updatedItem)
      dialogRef.current?.close()
    }

    const handleClose = () => {
      dialogRef.current?.close()
      onClose()
    }

    return (
      <Dialog ref={dialogRef} title={t.common.actions.edit} onClose={handleClose}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Label htmlFor="edit-item-name">{t.form.labels.nameWithColon}</Label>
          <Input
            id="edit-item-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setNameError(null)
            }}
            autoFocus
          />
          <ErrorMessage message={nameError} />

          <Label htmlFor="edit-item-tier">{t.tierList.tierLabel}</Label>
          <TierInput
            id="edit-item-tier"
            value={tier}
            onChange={(val) => {
              setTier(val)
              setTierError(null)
            }}
            {...(availableTiers && { availableTiers })}
          />
          <ErrorMessage message={tierError} />

          <div className="space-y-2">
            <Label htmlFor="edit-item-image">{t.tierList.imageLabel}</Label>
            <p className={`text-xs ${TEXT.secondary}`}>
              {t.tierList.imageFormats} {getAllowedFormatsText()}. {t.tierList.imageMaxSize}{' '}
              {t.tierList.imageResize}
            </p>
            <FileInput
              id="edit-item-image"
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
              <p className={`text-sm ${TEXT.secondary}`}>{t.tierList.imageCompressing}</p>
            )}
            <ErrorMessage message={imageError} />
          </div>

          <Button type="submit">{t.common.actions.save}</Button>
        </form>
      </Dialog>
    )
  }
)

TierEditItemDialog.displayName = 'TierEditItemDialog'
