import { forwardRef, useImperativeHandle, useRef } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import type { TierItem } from '@/types'
import type { TierId } from '@/constants'
import { TierAddItemForm } from './TierAddItemForm'

interface TierAddItemDialogProps {
  listName: string
  maxId: number
  onAdd: (item: TierItem) => void
  onClose: () => void
  availableTiers?: TierId[]
}

export interface TierAddItemDialogHandle {
  open: () => void
  close: () => void
}

export const TierAddItemDialog = forwardRef<TierAddItemDialogHandle, TierAddItemDialogProps>(
  ({ listName, maxId, onAdd, onClose, availableTiers }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    const handleAdd = (item: TierItem) => {
      onAdd(item)
      dialogRef.current?.close()
    }

    const handleClose = () => {
      dialogRef.current?.close()
      onClose()
    }

    return (
      <Dialog ref={dialogRef} title={listName} onClose={onClose}>
        <TierAddItemForm
          maxId={maxId}
          onAdd={handleAdd}
          onClose={handleClose}
          {...(availableTiers && { availableTiers })}
        />
      </Dialog>
    )
  }
)

TierAddItemDialog.displayName = 'TierAddItemDialog'
