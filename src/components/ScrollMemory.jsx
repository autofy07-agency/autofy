import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scroll position when moving between pages: a new page opens at the top, and
// Back / Forward return to where the visitor was.

// Runs before the browser paints; the build-time render has no layout.
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

const positions = new Map() // history entry → scroll position
let firstPage = true

const setRestoration = (mode) => () => {
  window.history.scrollRestoration = mode
}

// Remembers the position of each page as the visitor leaves it.
export default function ScrollMemory() {
  const { key } = useLocation()

  useBeforePaint(() => () => positions.set(key, window.scrollY), [key])

  // The browser still restores the position on refresh; after that, we do it.
  useEffect(() => {
    const takeOver = setRestoration('manual')
    const handBack = setRestoration('auto')
    if (document.readyState === 'complete') takeOver()
    window.addEventListener('load', takeOver)
    window.addEventListener('pageshow', takeOver)
    window.addEventListener('pagehide', handBack)
    return () => {
      window.removeEventListener('load', takeOver)
      window.removeEventListener('pageshow', takeOver)
      window.removeEventListener('pagehide', handBack)
    }
  }, [])

  return null
}

// Rendered with every page, so it runs when that page replaces the old one.
export function ScrollOnArrival() {
  const { key } = useLocation()

  useBeforePaint(() => {
    if (!firstPage) window.scrollTo({ top: positions.get(key) ?? 0, behavior: 'instant' })
    firstPage = false
  }, [])

  return null
}
