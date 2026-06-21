import { forwardRef, useImperativeHandle, useRef } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import { Button } from '@/ui'
import { useTranslation } from '@/hooks/useTranslation'

interface DeleteListDialogProps {
  onConfirm: () => void
}

export interface DeleteListDialogHandle {
  open: () => void
  close: () => void
}

export const DeleteListDialog = forwardRef<DeleteListDialogHandle, DeleteListDialogProps>(
  ({ onConfirm }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)
    const { t } = useTranslation()

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    const handleConfirm = () => {
      onConfirm()
      dialogRef.current?.close()
    }

    const handleClose = () => {
      dialogRef.current?.close()
    }

    return (
      <Dialog ref={dialogRef} title={t.common.actions.delete}>
        <p className="mb-4 text-gray-900 dark:text-gray-100">
          {t.messages.confirmation.deleteList}
        </p>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleClose}>
            {t.common.actions.close}
          </Button>
          <Button variant="danger" onClick={handleConfirm}>
            {t.common.actions.delete}
          </Button>
        </div>
      </Dialog>
    )
  }
)

DeleteListDialog.displayName = 'DeleteListDialog'
