import { useCallback, useState } from 'react'

function getCookie(name: string) {
  const cookie = document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${name}=`))

  return cookie ? decodeURIComponent(cookie.split('=')[1]) : ''
}

type CookieOptions = {
  days?: number
  path?: string
}

export function useCookie(name: string, initialValue = '') {
  const [value, setValue] = useState(() => getCookie(name) || initialValue)

  const updateCookie = useCallback(
    (nextValue: string, options: CookieOptions = {}) => {
      const days = options.days ?? 7
      const path = options.path ?? '/'
      const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000)

      document.cookie = `${name}=${encodeURIComponent(
        nextValue,
      )}; expires=${expires.toUTCString()}; path=${path}`

      setValue(nextValue)
    },
    [name],
  )

  const deleteCookie = useCallback(() => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    setValue('')
  }, [name])

  return { value, setCookie: updateCookie, deleteCookie }
}
