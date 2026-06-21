export function setCookie(name: string, value: string, days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/; SameSite=Lax; Secure`
}

export function getCookie(name: string): string | null {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = document.cookie.match(new RegExp('(^| )' + escapedName + '=([^;]+)'))
  return match && match[2] !== undefined ? decodeURIComponent(match[2]) : null
}

export function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax; Secure`
}
