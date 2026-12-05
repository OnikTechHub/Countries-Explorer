import { useCallback, useEffect, useState } from 'react'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch('/countries.json', { signal: controller.signal })
        if (!res.ok) {
          throw new Error(`Could not load countries data (status ${res.status})`)
        }
        const data = await res.json()
        const list = Array.isArray(data) ? data : data?.countries
        if (!Array.isArray(list)) {
          throw new Error('Unexpected format in countries.json')
        }
        setCountries(list)
        setError(null)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => controller.abort()
  }, [reloadCount])

  const retry = useCallback(() => {
    setLoading(true)
    setError(null)
    setReloadCount((c) => c + 1)
  }, [])

  return { countries, loading, error, retry }
}
