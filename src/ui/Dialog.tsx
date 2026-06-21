import { forwardRef, useImperativeHandle, useRef, type ReactNode } from 'react'
import { useTranslation } from '@/hooks/useTranslation'
import { GLASS, TRANSITION, SCALE, TEXT } from './styles'

export interface DialogHandle {
  open: () => void
  close: () => void
}

interface DialogProps {
  title: string
  className?: string
  children: ReactNode
  onClose?: (() => void) | undefined
  showCloseButton?: boolean
}

export const Dialog = forwardRef<DialogHandle, DialogProps>(
  ({ title, className, children, onClose, showCloseButton = true }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const { t } = useTranslation()

    useImperativeHandle(ref, () => ({
      open: () => dialogRef.current?.showModal(),
      close: () => dialogRef.current?.close(),
    }))

    const handleClose = () => {
      dialogRef.current?.close()
      onClose?.()
    }

    return (
      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        className={`w-full sm:max-w-md p-0 rounded-2xl ${GLASS.strong} shadow-2xl my-auto mx-4 sm:m-auto backdrop:bg-black/50 backdrop:backdrop-blur-sm ${className}`.trim()}
      >
        <header className="flex items-center justify-between mb-6 p-6 pb-0">
          <h2 className={`text-2xl font-bold ${TEXT.primary}`}>{title}</h2>
          {showCloseButton && (
            <button
              className={`ml-4 text-2xl font-bold bg-transparent border-none cursor-pointer hover:opacity-75 ${TEXT.primary} ${SCALE.hover.md} ${TRANSITION}`}
              aria-label={t.common.actions.close}
              onClick={handleClose}
            >
              &times;
            </button>
          )}
        </header>
        <div className="relative dialog-content p-6 pt-0">{children}</div>
      </dialog>
    )
  }
)

Dialog.displayName = 'Dialog'
