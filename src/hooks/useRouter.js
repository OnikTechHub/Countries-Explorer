import { useCallback, useEffect, useState } from 'react'

export function useRouter() {
  const [path, setPath] = useState(() => window.location.pathname || '/')

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    if (to === window.location.pathname) return
    window.history.pushState({}, '', to)
    setPath(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const match = path.match(/^\/country\/([^/]+)\/?$/i)
  const countryCode = match ? decodeURIComponent(match[1]).toUpperCase() : null

  return { path, countryCode, navigate }
}
