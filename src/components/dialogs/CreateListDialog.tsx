import { forwardRef, useImperativeHandle, useRef } from 'react'
import { Dialog } from '@/ui/Dialog'
import type { DialogHandle } from '@/ui'
import { CreateListForm } from '@/components/CreateListForm'
import { useTranslation } from '@/hooks/useTranslation'
import type { ListType } from '@/types'
import type { TierId } from '@/constants'

interface CreateListDialogProps {
  onCreate: (
    name: string,
    type: ListType,
    emoji: string,
    availableTiers?: TierId[],
    customTierNames?: Partial<Record<TierId, string>>
  ) => void
}

export interface CreateListDialogHandle {
  open: () => void
  close: () => void
}

export const CreateListDialog = forwardRef<CreateListDialogHandle, CreateListDialogProps>(
  ({ onCreate }, ref) => {
    const dialogRef = useRef<DialogHandle>(null)
    const { t } = useTranslation()

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.open(),
      close: () => dialogRef.current?.close(),
    }))

    return (
      <Dialog ref={dialogRef} title={t.list.actions.createNewList} className="overflow-visible">
        <CreateListForm onCreate={onCreate} />
      </Dialog>
    )
  }
)

CreateListDialog.displayName = 'CreateListDialog'
