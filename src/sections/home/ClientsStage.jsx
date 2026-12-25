import { useEffect, useRef, useState } from 'react'
import {
  animate, cubicBezier, m, useInView, useMotionValue,
  useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { FamilyLine, Words, settle } from './clientText'

// Large screens: one pinned screen, two scenes.
//   1. On arrival a card rises from below, straightens and opens into a fan.
//   2. Scrolling closes the fan into a stack, which reopens as a staircase.
// A faded copy of the cards scrolls by behind them the whole time.
// Messages live in src/data/testimonials.js.

const smooth = cubicBezier(0.45, 0, 0.2, 1)
const MIDDLE = (testimonials.length - 1) / 2

// Distances are percentages of a card's own width (x) and height (y).
const FAN_X = 60
const STAIRS = { x: 6, y: -9, stepX: 47, stepY: 7, grow: 0.17 }

const CARD = 'w-[var(--card)] aspect-[2/3] -ml-[calc(var(--card)/2)] -mt-[calc(var(--card)*0.75)]'
const ANCHOR = 'absolute left-1/2 top-[58%]'

const fanPose = (i) => {
  const offset = i - MIDDLE
  return { x: offset * FAN_X, y: offset ** 2 * 1.3, rotate: offset * 3.4 }
}

// How far `value` is through the range from..to, eased, as 0..1.
const phase = (value, from, to) => smooth(Math.min(1, Math.max(0, (value - from) / (to - from))))

function NameTag({ name, show, delay = 0, className }) {
  return (
    <m.span
      aria-hidden="true"
      initial={false}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      transition={show ? { type: 'spring', stiffness: 420, damping: 20, delay } : { duration: 0.15 }}
      className={`absolute bottom-full left-[12%] mb-3 origin-bottom-left whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold text-white pointer-events-none ${className}`}
    >
      {name}
      <span className="absolute left-5 top-full -mt-px border-x-[5px] border-t-[7px] border-x-transparent" />
    </m.span>
  )
}

function Card({ story, index, enter, fan, progress, waving, showTag, tagClass, onOpen, children }) {
  const pose = useTransform(() => {
    const below = 1 - enter.get()
    const closed = phase(progress.get(), 0.06, 0.44)
    const stairs = phase(progress.get(), 0.5, 0.88)
    const open = fan.get() * (1 - closed)
    const stacked = closed * (1 - stairs)
    const spread = fanPose(index)
    return {
      x: spread.x * open + (STAIRS.x + index * STAIRS.stepX) * stairs,
      y: below * 135 + spread.y * open + stacked * 8 + (STAIRS.y + index * STAIRS.stepY) * stairs,
      rotate: below * -22 + spread.rotate * open,
      scale: 1 + below * 0.2 - stacked * 0.08 + STAIRS.grow * stairs,
    }
  })
  const transform = useTransform(pose, (p) =>
    `translate3d(${p.x.toFixed(2)}%, ${p.y.toFixed(2)}%, 0) rotate(${p.rotate.toFixed(2)}deg) scale(${p.scale.toFixed(4)})`)

  return (
    <div className={`${ANCHOR} z-[var(--z)] hover:z-20 focus-within:z-20`} style={{ '--z': index + 1 }}>
      <m.div style={{ transform }} className={`relative will-change-transform ${CARD}`}>
        <div
          className={`relative w-full h-full ${waving ? 'animate-card-wave' : ''}`}
          style={{ animationDelay: `${2.4 + index * 0.6}s` }}
        >
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Read ${story.name}'s message`}
            onClick={onOpen}
            className="block w-full h-full overflow-hidden rounded-2xl bg-white shadow-[0_8px_22px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4%] hover:scale-[1.04] active:scale-[0.98] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-teal-600"
          >
            <img
              src={`/images/clients/${story.id}-480.webp`}
              alt={`Chat message from ${story.name}: "${story.quote}"`}
              width="480"
              height="720"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="w-full h-full object-cover"
            />
          </button>
          {tagClass && <NameTag name={story.name} show={showTag} delay={index * 0.15} className={tagClass} />}
          {children}
        </div>
      </m.div>
    </div>
  )
}

// Decorative: repeats the cards above, so it is hidden from screen readers.
function BackgroundRail({ show, moving }) {
  const cards = [...testimonials, ...testimonials, ...testimonials]
  return (
    <m.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: show ? 0.6 : 0 }}
      transition={{ duration: 1.2, delay: show ? 1.3 : 0 }}
      className="absolute inset-x-0 top-[58%] -translate-y-1/2 overflow-hidden pointer-events-none [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]"
    >
      <div className="flex w-max py-px animate-rail" style={{ animationPlayState: moving ? 'running' : 'paused' }}>
        {cards.map(({ id }, i) => (
          <div key={i} className="shrink-0 pr-6">
            <img
              src={`/images/clients/${id}-480.webp`}
              alt=""
              width="480"
              height="720"
              loading="lazy"
              decoding="async"
              className="w-[calc(var(--card)*0.88)] h-auto rounded-2xl ring-1 ring-slate-900/10"
            />
          </div>
        ))}
      </div>
    </m.div>
  )
}

// The "+" on the front card. Opens the portfolio.
function MoreBadge({ show }) {
  return (
    <m.div
      initial={false}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      transition={show ? { type: 'spring', stiffness: 380, damping: 18, delay: 1.9 } : { duration: 0 }}
      className="absolute -top-5 right-3"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-violet-500/50 motion-safe:animate-ping [animation-duration:2.4s]" />
      <Link
        to="/websites"
        className="relative flex items-center gap-1 h-11 min-w-11 justify-center rounded-full xl:pl-3 xl:pr-4 bg-[#732bf5] text-white text-sm font-semibold ring-4 ring-white transition-transform duration-300 hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-violet-700"
      >
        <Plus aria-hidden="true" className="w-5 h-5 stroke-[3]" />
        <span className="sr-only xl:not-sr-only">More</span>
        <span className="sr-only"> of our client work</span>
      </Link>
    </m.div>
  )
}

// Cards with a name tag in the fan, and in the staircase.
const fanTags = [
  { index: 1, className: 'bg-blue-600 [&>span]:border-t-blue-600' },
  { index: testimonials.length - 1, className: 'bg-teal-600 [&>span]:border-t-teal-600' },
]
const stairTags = ['bg-indigo-700 [&>span]:border-t-indigo-700', 'bg-slate-900 [&>span]:border-t-slate-900']

export default function ClientsStage({ onOpen }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [scene, setScene] = useState({ text: false, tags: false })
  const reduced = useReducedMotion()
  const arrived = useInView(stageRef, { once: true, amount: 0.5 })

  const onScreen = useInView(stageRef)

  const enter = useMotionValue(0)
  const fan = useMotionValue(0)
  useEffect(() => {
    if (!arrived || !window.matchMedia('(min-width: 1024px)').matches) return
    if (reduced) {
      enter.set(1)
      fan.set(1)
      return
    }
    const runs = [
      animate(enter, 1, { duration: 0.95, ease: settle }),
      animate(fan, 1, { duration: 1, ease: settle, delay: 0.65 }),
    ]
    return () => runs.forEach((run) => run.stop())
  }, [arrived, reduced, enter, fan])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 30, mass: 0.4 })
  const progress = useTransform(() => (reduced ? 0 : eased.get()))
  const titleY = useTransform(progress, [0.05, 0.45], ['0%', '-110%'])

  useMotionValueEvent(progress, 'change', (p) => {
    const next = { text: p > 0.52, tags: p > 0.82 }
    setScene((now) => (now.text === next.text && now.tags === next.tags ? now : next))
  })

  return (
    <section ref={sectionRef} className="hidden lg:block relative h-[320svh] motion-reduce:h-[100svh] bg-white border-t border-slate-100">
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] min-h-[540px] overflow-hidden [--card:min(17vw,33svh)]"
      >
        <BackgroundRail show={arrived} moving={onScreen} />

        {/* Cards */}
        <div className="absolute inset-0">
          {testimonials.map((story, i) => (
            <Card
              key={story.id}
              story={story}
              index={i}
              enter={enter}
              fan={fan}
              progress={progress}
              waving={arrived && onScreen}
              showTag={scene.tags}
              tagClass={stairTags[i]}
              onOpen={(e) => onOpen(i, e)}
            >
              {i === testimonials.length - 1 && <MoreBadge show={arrived} />}
            </Card>
          ))}
        </div>

        {/* Scene 1: scrolls away over the cards */}
        <m.div style={{ y: titleY }} className="absolute inset-0 z-30 pointer-events-none">
          <Words
            as="h2"
            text="Our Clients"
            show={arrived}
            className="absolute inset-x-0 top-[max(7.75rem,15svh)] text-center font-display font-bold text-6xl tracking-tight text-slate-900"
          />
          {fanTags.map(({ index, className }) => {
            const { x, y, rotate } = fanPose(index)
            return (
              <div key={index} className={ANCHOR}>
                <div className={`relative ${CARD}`} style={{ transform: `translate(${x}%, ${y}%) rotate(${rotate}deg)` }}>
                  <NameTag name={testimonials[index].name} show={arrived} delay={1.45 + index * 0.05} className={className} />
                </div>
              </div>
            )
          })}
          <Words
            as="p"
            text="Real journeys, real words. Tap a client to read their story."
            show={arrived}
            delay={1}
            step={0.05}
            className="absolute inset-x-0 bottom-[5svh] text-center text-base text-slate-600"
          />
        </m.div>

        {/* Scene 2 */}
        <div className="absolute inset-x-0 top-[max(7.25rem,16svh)] z-30 max-w-7xl mx-auto px-8 pointer-events-none">
          <FamilyLine show={scene.text} className="text-4xl xl:text-5xl" />
        </div>
      </div>
    </section>
  )
}
