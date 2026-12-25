import { Suspense, lazy, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollMemory, { ScrollOnArrival } from './components/ScrollMemory'
import PageSEO from './components/PageSEO'
import { routes } from './routes'

const MouseSpotlight = lazy(() => import('./components/MouseSpotlight'))
const CustomCursor = lazy(() => import('./components/CustomCursor'))

function PointerEffects() {
  const [hasFinePointer, setHasFinePointer] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setHasFinePointer(mq.matches)
    const onChange = (e) => setHasFinePointer(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (!hasFinePointer) return null
  return (
    <Suspense fallback={null}>
      <MouseSpotlight />
      <CustomCursor />
    </Suspense>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {routes.map(({ path, Page }) => (
          <Route key={path} path={path} element={<><ScrollOnArrival /><Page /></>} />
        ))}
      </Routes>
    </AnimatePresence>
  )
}

// The router is supplied by the caller: BrowserRouter in the browser
// (src/main.jsx) and StaticRouter while prerendering (src/entry-server.jsx).
export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <ScrollMemory />
      <PageSEO />
      <PointerEffects />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main id="main-content" className="relative flex-1">
          <Suspense fallback={<div className="min-h-screen" />}>
            <AnimatedRoutes />
          </Suspense>
        </main>
        <Footer />
      </div>
    </LazyMotion>
  )
}
