import { useRef, useState } from 'react'
import type { InputHTMLAttributes, DragEvent } from 'react'
import { GLASS, FOCUS_RING, TRANSITION, ICON_BUTTON, BORDERS, BG, TEXT } from './styles'
import { useTranslation } from '@/hooks/useTranslation'

interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onFileChange?: (file: File | null) => void
  previewImage?: string | null
  onRemoveImage?: () => void
}

export const FileInput = ({
  onFileChange,
  previewImage,
  onRemoveImage,
  disabled,
  accept,
  className = '',
  ...props
}: FileInputProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useTranslation()

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (!disabled) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    if (disabled) return

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      const file = files[0]

      if (!file) return

      // Check if file type is accepted
      if (accept && !matchesAcceptTypes(file, accept)) {
        return
      }

      if (fileInputRef.current) {
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(file)
        fileInputRef.current.files = dataTransfer.files
      }

      onFileChange?.(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    onFileChange?.(file)
  }

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }

  const matchesAcceptTypes = (file: File, accept: string): boolean => {
    const acceptTypes = accept.split(',').map((type) => type.trim())

    for (const acceptType of acceptTypes) {
      if (acceptType.startsWith('.')) {
        // File extension match
        if (file.name.toLowerCase().endsWith(acceptType.toLowerCase())) {
          return true
        }
      } else if (acceptType.includes('/*')) {
        // MIME type wildcard match (e.g., image/*)
        const [mainType] = acceptType.split('/')
        if (file.type.startsWith(mainType + '/')) {
          return true
        }
      } else if (file.type === acceptType) {
        // Exact MIME type match
        return true
      }
    }

    return false
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          ${GLASS.base} rounded-xl ${FOCUS_RING} ${TRANSITION}
          border-2 border-dashed 
          ${isDragging ? `${BORDERS.focus} ${BG.hover}` : BORDERS.interactive}
          ${
            disabled
              ? 'opacity-50 cursor-not-allowed'
              : `cursor-pointer hover:${BORDERS.focus.replace('border-', 'border-')} hover:shadow-lg`
          }
          p-8 text-center
          ${className}
        `.trim()}
      >
        <div className="flex flex-col items-center justify-center space-y-2">
          <svg
            className="w-12 h-12 text-gray-400 dark:text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <div>
            <p className="text-base font-bold text-gray-700 dark:text-gray-300">
              {t.form.fileInput.dragAndDrop}
            </p>
            <p className={`text-sm ${TEXT.tertiary} mt-1`}>{t.form.fileInput.orClickToUpload}</p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          disabled={disabled}
          accept={accept}
          className="hidden"
          {...props}
        />
      </div>

      {previewImage && (
        <div className="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <img
            src={previewImage}
            alt="Preview"
            className="w-16 h-16 object-cover rounded-lg shadow-sm"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onRemoveImage?.()
              if (fileInputRef.current) {
                fileInputRef.current.value = ''
              }
            }}
            disabled={disabled}
            className={`text-sm ${ICON_BUTTON.combined} p-1`}
          >
            ❌
          </button>
        </div>
      )}
    </div>
  )
}

FileInput.displayName = 'FileInput'
