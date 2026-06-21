import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setCookie, getCookie, deleteCookie } from '@/utils/cookies'

describe('cookies', () => {
  beforeEach(() => {
    document.cookie.split(';').forEach((cookie) => {
      const name = cookie.split('=')[0]?.trim()
      if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`
    })
  })

  it('returns null for a nonexistent cookie', () => {
    expect(getCookie('nonexistent')).toBeNull()
  })

  it('sets and gets a basic cookie', () => {
    setCookie('lang', 'pl', 30)
    expect(getCookie('lang')).toBe('pl')
  })

  it('handles cookie names with regex special characters', () => {
    setCookie('my.cookie', 'value', 1)
    expect(getCookie('my.cookie')).toBe('value')
  })

  it('sets cookie with an expiry date in the future', () => {
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    setCookie('future', 'value', 7)
    expect(getCookie('future')).toBe('value')
    vi.useRealTimers()
    expect(getCookie('future')).toBeNull()
  })

  it('only deletes the targeted cookie, leaving others intact', () => {
    setCookie('keep', 'me', 1)
    setCookie('remove', 'me', 1)
    deleteCookie('remove')
    expect(getCookie('keep')).toBe('me')
    expect(getCookie('remove')).toBeNull()
  })

  it('does not throw when deleting a non-existent cookie', () => {
    expect(() => deleteCookie('ghost')).not.toThrow()
  })
})
