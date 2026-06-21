// Allowed image formats
const ALLOWED_FORMATS = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml']
const ALLOWED_EXTENSIONS = ['JPG', 'JPEG', 'PNG', 'WEBP', 'SVG']

export const getAllowedFormatsText = (): string => {
  return ALLOWED_EXTENSIONS.join(', ')
}

/**
 * Compress an image file to a data URL with max dimensions of 150x150px
 * @param file - The image file to compress
 * @param maxSize - Maximum width/height in pixels (default: 150)
 * @returns Promise with the compressed image as data URL
 */
export const compressImage = (file: File, maxSize: number = 150): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      reject(new Error('File is not an image'))
      return
    }

    // Validate allowed formats
    if (!ALLOWED_FORMATS.includes(file.type)) {
      reject(new Error(`Only ${getAllowedFormatsText()} formats are allowed`))
      return
    }

    // Check file size (reject if > 10MB)
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('File size exceeds 10MB'))
      return
    }

    // Handle SVG separately (no compression needed)
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader()
      reader.onload = (e) => {
        resolve(e.target?.result as string)
      }
      reader.onerror = () => {
        reject(new Error('Failed to read SVG file'))
      }
      reader.readAsDataURL(file)
      return
    }

    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        // Calculate new dimensions maintaining aspect ratio
        let width = img.width
        let height = img.height

        if (width > height) {
          if (width > maxSize) {
            height = (height * maxSize) / width
            width = maxSize
          }
        } else {
          if (height > maxSize) {
            width = (width * maxSize) / height
            height = maxSize
          }
        }

        // Create canvas and draw resized image
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Failed to get canvas context'))
          return
        }

        // Add white background for transparency
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, width, height)

        // Use better image smoothing
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'

        ctx.drawImage(img, 0, 0, width, height)

        // Convert to data URL with quality compression
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
          resolve(dataUrl)
        } catch {
          reject(new Error('Failed to convert image to data URL'))
        }
      }

      img.onerror = () => {
        reject(new Error('Failed to load image'))
      }

      img.src = e.target?.result as string
    }

    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }

    reader.readAsDataURL(file)
  })
}

/**
 * Validate if a string is a valid data URL
 */
export const isValidDataUrl = (str: string): boolean => {
  return str.startsWith('data:image/')
}
