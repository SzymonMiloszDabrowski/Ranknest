import { forwardRef, useImperativeHandle, useRef, useState, useEffect } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import { Button, Input, EmojiPicker, Label } from '@/ui'
import ErrorMessage from '@/ui/ErrorMessage'
import { useTranslation } from '@/hooks/useTranslation'
import { validateListName } from '@/utils/validation'

interface EditListDialogProps {
  listName: string
  listEmoji: string
  onSave: (newName: string, newEmoji: string) => void
  onClose?: (() => void) | undefined
}

export interface EditListDialogHandle {
  open: () => void
  close: () => void
}

export const EditListDialog = forwardRef<EditListDialogHandle, EditListDialogProps>(
  ({ listName, listEmoji, onSave, onClose }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)
    const [editName, setEditName] = useState(listName)
    const [editEmoji, setEditEmoji] = useState(listEmoji)
    const [error, setError] = useState<string | null>(null)
    const { t } = useTranslation()

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEditName(listName)

      setEditEmoji(listEmoji)
    }, [listName, listEmoji])

    const handleSave = () => {
      setError(null)

      const validationError = validateListName(editName)
      if (validationError) {
        setError(
          t.messages.validation[
            validationError.message.split('.')[1] as keyof typeof t.messages.validation
          ]
        )
        return
      }

      onSave(editName.trim(), editEmoji)
      dialogRef.current?.close()
    }

    const handleClose = () => {
      dialogRef.current?.close()
      onClose?.()
    }

    return (
      <Dialog ref={dialogRef} title={t.common.actions.edit} onClose={onClose}>
        <div className="mb-4">
          <EmojiPicker value={editEmoji} onChange={setEditEmoji} label={t.form.labels.emoji} />
        </div>

        <div className="mb-4">
          <Label>{t.form.labels.listNameWithColon}</Label>
          <Input
            type="text"
            value={editName}
            onChange={(e) => {
              setEditName(e.target.value)
              setError(null)
            }}
            placeholder={t.form.labels.listName}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <ErrorMessage message={error} />
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleClose}>
            {t.common.actions.close}
          </Button>
          <Button variant="primary" onClick={handleSave}>
            {t.common.actions.save}
          </Button>
        </div>
      </Dialog>
    )
  }
)

EditListDialog.displayName = 'EditListDialog'
