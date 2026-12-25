import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { FamilyLine, Words } from './clientText'

const SPEED = 38 // pixels per second
const REST = 1000 // pause after a swipe, in ms

// Three copies, so the row can loop. Only the first is announced by screen readers.
const copies = [0, 1, 2]

// Phones and tablets: a native scroller that drifts by itself and can be swiped.
export default function ClientsRow({ paused, onOpen }) {
  const sectionRef = useRef(null)
  const scrollerRef = useRef(null)
  const arrived = useInView(sectionRef, { once: true, amount: 0.3 })
  const moving = useInView(sectionRef) && !paused

  useEffect(() => {
    if (!moving || window.matchMedia('(min-width: 1024px)').matches) return
    const scroller = scrollerRef.current
    const cards = [...scroller.querySelectorAll('button')]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let last = performance.now()
    let restUntil = 0
    let touching = false
    let position = scroller.scrollLeft || scroller.scrollWidth / 3
    scroller.scrollLeft = position

    const tick = (now) => {
      const elapsed = Math.min(now - last, 50)
      last = now

      // The row is somewhere we did not put it: the visitor is swiping.
      if (touching || Math.abs(scroller.scrollLeft - position) > 1.5) {
        position = scroller.scrollLeft
        restUntil = now + REST
      } else if (!still && now > restUntil) {
        position += (SPEED * elapsed) / 1000
      }

      // Jump back by one copy at either end, unless a finger is on the row.
      const loop = scroller.scrollWidth / 3
      if (!touching) {
        if (position >= loop * 2) position -= loop
        else if (position < loop * 0.5) position += loop
      }
      if (Math.abs(scroller.scrollLeft - position) > 0.01 && now > restUntil - REST + 50) scroller.scrollLeft = position

      // The card in the middle stands straight; the others tilt away from it.
      if (!still) {
        const step = loop / testimonials.length
        const middle = position + scroller.clientWidth / 2
        cards.forEach((card, i) => {
          const offset = Math.max(-2, Math.min(2, ((i + 0.5) * step - middle) / step))
          const distance = Math.abs(offset)
          card.style.transform = `translateY(${distance * 12}px) rotate(${offset * 3}deg) scale(${1.04 - distance * 0.07})`
        })
      }
      frame = requestAnimationFrame(tick)
    }

    const touchStart = () => { touching = true }
    const touchEnd = () => { touching = false }
    scroller.addEventListener('touchstart', touchStart, { passive: true })
    scroller.addEventListener('touchend', touchEnd)
    scroller.addEventListener('touchcancel', touchEnd)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('touchstart', touchStart)
      scroller.removeEventListener('touchend', touchEnd)
      scroller.removeEventListener('touchcancel', touchEnd)
    }
  }, [moving])

  return (
    <section ref={sectionRef} className="lg:hidden py-16 sm:py-20 bg-white border-t border-slate-100 overflow-hidden">
      <div className="px-5 text-center">
        <Words as="h2" text="Our Clients" show={arrived} className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-slate-900" />
        <FamilyLine show={arrived} className="mx-auto mt-3 text-xl sm:text-2xl" />
      </div>

      <div ref={scrollerRef} className="mt-4 flex overflow-x-auto overscroll-x-contain scrollbar-none py-8">
        {copies.map((copy) => (
          <div key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0">
            {testimonials.map((story, i) => (
              <div key={story.id} className="shrink-0 px-2">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Read ${story.name}'s message`}
                  tabIndex={copy > 0 ? -1 : undefined}
                  onClick={(e) => onOpen(i, e)}
                  className="block w-[min(66vw,300px)] aspect-[2/3] overflow-hidden rounded-3xl bg-white ring-1 ring-slate-900/10 shadow-[0_12px_28px_rgba(15,23,42,0.12)] will-change-transform focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-600"
                >
                  <img
                    src={`/images/clients/${story.id}.webp`}
                    srcSet={`/images/clients/${story.id}-480.webp 480w, /images/clients/${story.id}.webp 832w`}
                    sizes="min(66vw, 300px)"
                    alt={copy > 0 ? '' : `Chat message from ${story.name}: "${story.quote}"`}
                    width="832"
                    height="1248"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="px-6 flex flex-col items-center gap-5 text-center">
        <p className="text-sm sm:text-base text-slate-600 text-balance">Real journeys, real words. Tap a client to read their story.</p>
        <div className="relative">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-violet-500/40 motion-safe:animate-ping [animation-duration:2.4s]" />
          <Link
            to="/websites"
            className="relative flex items-center gap-1.5 h-11 pl-4 pr-5 rounded-full bg-[#732bf5] text-white text-sm font-semibold active:scale-95 transition-transform duration-300"
          >
            <Plus aria-hidden="true" className="w-5 h-5 stroke-[3]" />
            More<span className="sr-only"> of our client work</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
