import { forwardRef, useImperativeHandle, useRef } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import type { RatingItem } from '@/types'
import { RatingAddItemForm } from './RatingAddItemForm'

interface RatingAddItemDialogProps {
  listName: string
  maxId: number
  onAdd: (item: RatingItem) => void
  onClose: () => void
}

export interface RatingAddItemDialogHandle {
  open: () => void
  close: () => void
}

export const RatingAddItemDialog = forwardRef<RatingAddItemDialogHandle, RatingAddItemDialogProps>(
  ({ listName, maxId, onAdd, onClose }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    const handleAdd = (item: RatingItem) => {
      onAdd(item)
      dialogRef.current?.close()
    }

    const handleClose = () => {
      dialogRef.current?.close()
      onClose()
    }

    return (
      <Dialog ref={dialogRef} title={listName} onClose={onClose}>
        <RatingAddItemForm maxId={maxId} onAdd={handleAdd} onClose={handleClose} />
      </Dialog>
    )
  }
)

RatingAddItemDialog.displayName = 'RatingAddItemDialog'
