import { useEffect } from 'react'
import { m } from 'framer-motion'
import { enter } from '../utils/enter'

const fadeIn = enter({ duration: 0.4 })
let isFirstRender = true

// Having an onUpdate makes Framer Motion write the opacity to the element itself.
// Otherwise the old page flashes back for a moment between fade-out and removal.
const keepFinalOpacity = () => {}

// Fades a page in (CSS) and out (AnimatePresence) on navigation.
// Skips the fade-in on the initial page load so FCP and LCP paint immediately.
export default function PageTransition({ className = 'relative', children }) {
  const skipInitialFade = isFirstRender
  useEffect(() => {
    isFirstRender = false
  }, [])

  return (
    <m.div
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onUpdate={keepFinalOpacity}
      style={skipInitialFade ? undefined : fadeIn}
      className={className}
    >
      {children}
    </m.div>
  )
}
