import { useEffect, useRef, useState } from 'react'
import {
  MotionConfig, m, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform,
} from 'framer-motion'
import { settle } from './clientText'
import { processSteps } from './processSteps'
import { StepBox, StepNumber } from './ProcessStep'

// A step arrives in order: number, connector, box, icon, title, text.
function Step({ step, number, reached, current }) {
  return (
    <li className="relative">
      <div className="absolute -left-[36px] top-5 flex items-center">
        <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${reached ? 'bg-[#2b3ff2]' : 'bg-slate-300'}`} />
        <m.span
          initial={false}
          animate={{ scaleX: reached ? 1 : 0 }}
          transition={{ duration: 0.25, ease: settle }}
          className="w-2.5 h-0.5 bg-[#2b3ff2] origin-left"
        />
        <span className="w-7 h-7">
          <StepNumber number={number} reached={reached} className="text-xs ring-2 shadow-sm" />
        </span>
      </div>
      <StepBox step={step} reached={reached} current={current} from={36} className="ml-4 p-4 origin-left" />
    </li>
  )
}

// Phones and tablets: a straight road that is laid while the visitor scrolls.
// Each step appears when the road gets to it, and leaves when the road goes back.
export default function ProcessRoad() {
  const listRef = useRef(null)
  const stops = useRef([]) // where each number sits on the road, 0..1
  const [reachedStep, setReachedStep] = useState(0)

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 72%', 'end 72%'] })
  const laid = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })
  const hidden = useTransform(laid, (v) => (1 - Math.min(1, Math.max(0, v))) * 100)
  const clipPath = useMotionTemplate`inset(0 0 ${hidden}% 0 round 999px)`
  const tipY = useTransform(hidden, (v) => `${100 - v}%`)

  useMotionValueEvent(laid, 'change', (v) => {
    setReachedStep(stops.current.filter((stop) => v >= stop).length)
  })

  useEffect(() => {
    if (window.matchMedia('(min-width: 1024px)').matches) return
    const list = listRef.current
    const measure = () => {
      if (list.offsetHeight) stops.current = [...list.children].map((item) => (item.offsetTop + 34) / list.offsetHeight)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="lg:hidden relative pl-14">
        <div aria-hidden="true" className="absolute left-1.5 inset-y-0 w-9">
          <div className="absolute inset-0 rounded-full bg-slate-100" />
          <m.div style={{ clipPath }} className="absolute inset-0 rounded-full bg-[#d9dfeb] p-1">
            <div className="w-full h-full rounded-full bg-[#1c2235] flex justify-center">
              <div className="h-full border-l-2 border-dashed border-white/90" />
            </div>
          </m.div>
          {/* Light at the end of the finished road */}
          <m.div style={{ y: tipY }} className="absolute inset-0">
            <span className="absolute left-1/2 -top-3 -ml-[7px] w-3.5 h-3.5 rounded-full bg-white border-[3px] border-[#2b3ff2] shadow-[0_0_0_6px_rgba(43,63,242,0.18)]" />
          </m.div>
        </div>

        <ol ref={listRef} className="relative space-y-6 py-2">
          {processSteps.map((step, idx) => (
            <Step key={step.title} step={step} number={idx + 1} reached={idx < reachedStep} current={idx === reachedStep - 1} />
          ))}
        </ol>
      </div>
    </MotionConfig>
  )
}
