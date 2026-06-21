import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { compressImage, isValidDataUrl, getAllowedFormatsText } from '@/utils/imageCompression'

describe('getAllowedFormatsText', () => {
  it('returns a string containing the basic formats', () => {
    const result = getAllowedFormatsText()
    expect(result).toContain('JPG')
    expect(result).toContain('PNG')
    expect(result).toContain('WEBP')
    expect(result).toContain('SVG')
  })

  it('returns values separated by commas', () => {
    const result = getAllowedFormatsText()
    expect(result).toMatch(/,/)
  })
})

describe('isValidDataUrl', () => {
  it('returns true for a valid JPEG data URL', () => {
    expect(isValidDataUrl('data:image/jpeg;base64,/9j/abc')).toBe(true)
  })

  it('returns true for a PNG data URL', () => {
    expect(isValidDataUrl('data:image/png;base64,iVBOR')).toBe(true)
  })

  it('returns true for an SVG data URL', () => {
    expect(isValidDataUrl('data:image/svg+xml;base64,PHN2Zy')).toBe(true)
  })

  it('returns false for a plain string', () => {
    expect(isValidDataUrl('hello world')).toBe(false)
  })

  it('returns false for a file URL', () => {
    expect(isValidDataUrl('https://example.com/image.jpg')).toBe(false)
  })

  it('returns false for an empty string', () => {
    expect(isValidDataUrl('')).toBe(false)
  })

  it('returns false for a non-image data URL', () => {
    expect(isValidDataUrl('data:text/plain;base64,aGVsbG8=')).toBe(false)
  })
})

describe('compressImage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  const createMockFile = (type: string, size: number = 1000, name = 'test.jpg'): File => {
    const content = new Uint8Array(size)
    return new File([content], name, { type })
  }

  it('rejects a file with an unsupported MIME type', async () => {
    const file = createMockFile('application/pdf')
    await expect(compressImage(file)).rejects.toThrow()
  })

  it('rejects a non-image file', async () => {
    const file = createMockFile('text/plain')
    await expect(compressImage(file)).rejects.toThrow('File is not an image')
  })

  it('rejects an image file with an unsupported format (e.g. BMP)', async () => {
    const file = createMockFile('image/bmp')
    await expect(compressImage(file)).rejects.toThrow()
  })

  it('rejects a file larger than 10 MB', async () => {
    const oversizedFile = createMockFile('image/jpeg', 11 * 1024 * 1024)
    await expect(compressImage(oversizedFile)).rejects.toThrow('File size exceeds 10MB')
  })

  it('handles an SVG file (read via FileReader)', async () => {
    const svgContent =
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>'
    const file = new File([svgContent], 'test.svg', { type: 'image/svg+xml' })

    class MockFileReaderSuccess {
      onload: ((e: ProgressEvent<FileReader>) => void) | null = null
      onerror: (() => void) | null = null
      readAsDataURL(_f: File) {
        setTimeout(() => {
          if (this.onload) {
            this.onload({
              target: { result: 'data:image/svg+xml;base64,dGVzdA==' },
            } as unknown as ProgressEvent<FileReader>)
          }
        }, 0)
      }
    }

    vi.stubGlobal('FileReader', MockFileReaderSuccess)

    const result = await compressImage(file)
    expect(result).toBe('data:image/svg+xml;base64,dGVzdA==')
    vi.unstubAllGlobals()
  })

  it('rejects an SVG when FileReader returns an error', async () => {
    const file = new File(['<svg/>'], 'test.svg', { type: 'image/svg+xml' })

    class MockFileReaderError {
      onload: any = null
      onerror: any = null
      readAsDataURL(_f: File) {
        setTimeout(() => {
          if (this.onerror) this.onerror()
        }, 0)
      }
    }

    vi.stubGlobal('FileReader', MockFileReaderError)

    await expect(compressImage(file)).rejects.toThrow('Failed to read SVG file')
    vi.unstubAllGlobals()
  })
})

interface MockCanvas {
  width: number
  height: number
  getContext: ReturnType<typeof vi.fn>
  toDataURL: ReturnType<typeof vi.fn>
}

describe('compressImage — canvas (non-SVG)', () => {
  let mockCtx: Record<string, unknown>
  let mockCanvas: MockCanvas

  const stubFileReader = (result: string) => {
    class MockFR {
      onload: any = null
      onerror: any = null
      readAsDataURL(_f: File) {
        setTimeout(() => this.onload?.({ target: { result } }), 0)
      }
    }
    vi.stubGlobal('FileReader', MockFR)
  }

  const stubImage = (width: number, height: number, fail = false) => {
    class MockImg {
      width = width
      height = height
      onload: (() => void) | null = null
      onerror: (() => void) | null = null
      set src(_: string) {
        setTimeout(() => (fail ? this.onerror?.() : this.onload?.()), 0)
      }
    }
    vi.stubGlobal('Image', MockImg)
  }

  beforeEach(() => {
    mockCtx = {
      fillStyle: '',
      fillRect: vi.fn(),
      imageSmoothingEnabled: false,
      imageSmoothingQuality: 'low',
      drawImage: vi.fn(),
    }
    mockCanvas = {
      width: 0,
      height: 0,
      getContext: vi.fn().mockReturnValue(mockCtx),
      toDataURL: vi.fn().mockReturnValue('data:image/jpeg;base64,mockdata'),
    }
    const origCreate = document.createElement.bind(document)
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      if (tag === 'canvas') return mockCanvas as unknown as HTMLCanvasElement
      return origCreate(tag)
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('resolves with a data URL for a JPEG file', async () => {
    stubFileReader('data:image/jpeg;base64,abc')
    stubImage(100, 100)
    const file = new File([new Uint8Array(100)], 'photo.jpg', { type: 'image/jpeg' })
    const result = await compressImage(file)
    expect(result).toBe('data:image/jpeg;base64,mockdata')
  })

  it('resolves with a data URL for a PNG file', async () => {
    stubFileReader('data:image/png;base64,abc')
    stubImage(100, 100)
    const file = new File([new Uint8Array(100)], 'photo.png', { type: 'image/png' })
    const result = await compressImage(file)
    expect(result).toBe('data:image/jpeg;base64,mockdata')
  })

  it('caps the width of a wide image at maxSize and scales height proportionally', async () => {
    stubFileReader('data:image/jpeg;base64,wide')
    stubImage(300, 100) // width > 150 (default maxSize)
    const file = new File([new Uint8Array(100)], 'wide.jpg', { type: 'image/jpeg' })
    await compressImage(file)
    expect(mockCanvas.width).toBe(150)
    expect(mockCanvas.height).toBe(50) // 100 * (150 / 300)
  })

  it('caps the height of a tall image at maxSize and scales width proportionally', async () => {
    stubFileReader('data:image/jpeg;base64,tall')
    stubImage(100, 300) // height > 150
    const file = new File([new Uint8Array(100)], 'tall.jpg', { type: 'image/jpeg' })
    await compressImage(file)
    expect(mockCanvas.height).toBe(150)
    expect(mockCanvas.width).toBe(50) // 100 * (150 / 300)
  })

  it('does not resize an image smaller than maxSize', async () => {
    stubFileReader('data:image/jpeg;base64,small')
    stubImage(80, 60)
    const file = new File([new Uint8Array(100)], 'small.jpg', { type: 'image/jpeg' })
    await compressImage(file)
    expect(mockCanvas.width).toBe(80)
    expect(mockCanvas.height).toBe(60)
  })

  it('rejects when canvas 2D context cannot be obtained', async () => {
    mockCanvas.getContext.mockReturnValue(null)
    stubFileReader('data:image/jpeg;base64,abc')
    stubImage(100, 100)
    const file = new File([new Uint8Array(100)], 'photo.jpg', { type: 'image/jpeg' })
    await expect(compressImage(file)).rejects.toThrow('Failed to get canvas context')
  })

  it('rejects when toDataURL throws', async () => {
    mockCanvas.toDataURL.mockImplementation(() => {
      throw new Error('canvas tainted')
    })
    stubFileReader('data:image/jpeg;base64,abc')
    stubImage(100, 100)
    const file = new File([new Uint8Array(100)], 'photo.jpg', { type: 'image/jpeg' })
    await expect(compressImage(file)).rejects.toThrow('Failed to convert image to data URL')
  })

  it('rejects when the Image fails to load', async () => {
    stubFileReader('data:image/jpeg;base64,abc')
    stubImage(100, 100, true) // fail = true → fires onerror
    const file = new File([new Uint8Array(100)], 'photo.jpg', { type: 'image/jpeg' })
    await expect(compressImage(file)).rejects.toThrow('Failed to load image')
  })

  it('rejects when FileReader fails to read', async () => {
    class FailingFR {
      onload: any = null
      onerror: any = null
      readAsDataURL(_f: File) {
        setTimeout(() => this.onerror?.(), 0)
      }
    }
    vi.stubGlobal('FileReader', FailingFR)
    stubImage(100, 100)
    const file = new File([new Uint8Array(100)], 'photo.jpg', { type: 'image/jpeg' })
    await expect(compressImage(file)).rejects.toThrow('Failed to read file')
  })
})
