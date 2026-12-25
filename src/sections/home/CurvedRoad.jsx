import { useEffect, useRef, useState } from 'react'
import { MotionConfig, m, useSpring } from 'framer-motion'
import { processSteps } from './processSteps'
import { StepBox, StepNumber } from './ProcessStep'

// Road map geometry in SVG units. Each step has a dot on the road and, `STEM`
// further out, a numbered circle with its box: right, left, right, left, right.
const ROAD = { width: 680, height: 1340 }
const STEM = 85

// `reachedAt` is the scroll progress at which the step appears.
const places = [
  { x: 180, y: 110, reachedAt: 0.11 }, // Plan
  { x: 540, y: 375, reachedAt: 0.29 }, // Design
  { x: 140, y: 625, reachedAt: 0.46 }, // Build
  { x: 540, y: 875, reachedAt: 0.66 }, // Verify
  { x: 140, y: 1125, reachedAt: 0.84 }, // Launch
]
const steps = processSteps.map((step, idx) => {
  const isRight = idx % 2 === 0
  return { ...step, ...places[idx], isRight, circleX: places[idx].x + (isRight ? STEM : -STEM) }
})

const percent = (value, total) => `${(value / total) * 100}%`

const ROAD_PATH =
  'M 180 0 L 180 195 A 55 55 0 0 0 235 250 L 415 250 A 125 125 0 0 1 540 375 A 125 125 0 0 1 415 500 L 265 500 A 125 125 0 0 0 140 625 A 125 125 0 0 0 265 750 L 415 750 A 125 125 0 0 1 540 875 A 125 125 0 0 1 415 1000 L 265 1000 A 125 125 0 0 0 140 1125 A 125 125 0 0 0 265 1250 L 345 1250 A 50 50 0 0 1 395 1300 L 395 1340'

const road = { d: ROAD_PATH, strokeLinecap: 'round', strokeLinejoin: 'round' }

// Large screens: a winding road that is laid while the visitor scrolls through
// the section (`scrollProgress`, 0 to 1). Steps appear and leave as the road reaches them.
export default function CurvedRoad({ scrollProgress }) {
  const roadPathRef = useRef(null)
  const beaconOuterRef = useRef(null)
  const beaconInnerRef = useRef(null)

  const roadProgress = useSpring(scrollProgress, {
    stiffness: 100,
    damping: 24,
    restDelta: 0.001,
  })

  const [reachedStep, setReachedStep] = useState(0)

  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    let length = 0 // the path never changes, so measure it once
    const updateBeacon = (v) => {
      try {
        length ||= roadPathRef.current.getTotalLength()
        const { x, y } = roadPathRef.current.getPointAtLength(Math.max(0, Math.min(1, v)) * length)
        for (const dot of [beaconOuterRef.current, beaconInnerRef.current]) {
          dot.setAttribute('cx', x)
          dot.setAttribute('cy', y)
        }
      } catch {
        // Some browsers cannot measure the road while it is hidden (phones).
      }
    }

    updateBeacon(roadProgress.get())
    return roadProgress.on('change', (v) => {
      setReachedStep(steps.filter((step) => v >= step.reachedAt).length)
      updateBeacon(v)
    })
  }, [roadProgress])

  return (
    <MotionConfig reducedMotion="user">
      <div className="hidden lg:block relative">
        <div className="relative w-full max-w-[680px] mx-auto aspect-[680/1340]">
          {/* Asphalt road */}
          <svg
            viewBox="0 0 680 1340"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none select-none drop-shadow-[0_14px_24px_rgba(17,22,51,0.1)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="asphalt-surface" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#181e30" />
                <stop offset="50%" stopColor="#232a42" />
                <stop offset="100%" stopColor="#161b2c" />
              </linearGradient>
              <mask id="road-dash-mask">
                <m.path
                  {...road}
                  stroke="#ffffff"
                  strokeWidth="12"
                  style={{ pathLength: roadProgress }}
                />
              </mask>
            </defs>

            {/* Faint Guide Shoulder */}
            <path
              {...road}
              stroke="#eef1f7"
              strokeWidth="46"
            />

            {/* Outer Concrete Curb / Shoulder */}
            <m.path
              {...road}
              stroke="#d9dfeb"
              strokeWidth="46"
              style={{ pathLength: roadProgress }}
            />

            {/* Dark Asphalt Road Body */}
            <m.path
              {...road}
              stroke="url(#asphalt-surface)"
              strokeWidth="34"
              style={{ pathLength: roadProgress }}
            />

            {/* Crisp White Dashed Center Lane Markings */}
            <path
              d={ROAD_PATH}
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeDasharray="12 10"
              strokeLinecap="round"
              mask="url(#road-dash-mask)"
            />

            {/* Invisible Path Reference for Smooth SVG Beacon Positioning */}
            <path ref={roadPathRef} d={ROAD_PATH} fill="none" stroke="none" />

            {/* Moving Beacon Dot Along the Road */}
            <circle
              ref={beaconOuterRef}
              cx="180"
              cy="0"
              r="7.5"
              fill="#2b3ff2"
              opacity="0.28"
            />
            <circle
              ref={beaconInnerRef}
              cx="180"
              cy="0"
              r="3.8"
              fill="#ffffff"
              stroke="#2b3ff2"
              strokeWidth="2"
            />

            {/* Connector Stems & Center Road Dots */}
            {steps.map((step, idx) => {
              const isActive = idx < reachedStep
              return (
                <g key={step.title}>
                  <m.line
                    x1={step.x}
                    y1={step.y}
                    x2={step.circleX}
                    y2={step.y}
                    stroke="#2b3ff2"
                    strokeWidth="2.2"
                    initial={false}
                    animate={{ pathLength: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <circle
                    cx={step.x}
                    cy={step.y}
                    r={isActive ? 5.5 : 4.2}
                    className={`transition-all duration-300 ${isActive ? 'fill-[#2b3ff2]' : 'fill-slate-300'}`}
                  />
                </g>
              )
            })}
          </svg>

          {/* Numbered Blue Circles & Compact Side Boxes (1 = Right, 2 = Left, 3 = Right, 4 = Left, 5 = Right) */}
          {steps.map((step, idx) => {
            const reached = idx < reachedStep
            const top = percent(step.y, ROAD.height)

            return (
              <div key={step.title} className="group">
                <div
                  style={{ left: percent(step.circleX, ROAD.width), top }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 transition-transform duration-300 group-hover:scale-110"
                >
                  <StepNumber number={idx + 1} reached={reached} className="text-base ring-4 shadow-[0_8px_22px_rgba(43,63,242,0.25)]" />
                </div>
                <div
                  style={{
                    top,
                    ...(step.isRight
                      ? { left: percent(step.circleX + 34, ROAD.width) }
                      : { right: percent(ROAD.width - (step.circleX - 34), ROAD.width) }),
                  }}
                  className="absolute -translate-y-1/2 z-10 w-[230px]"
                >
                  <StepBox
                    step={step}
                    reached={reached}
                    current={idx === reachedStep - 1}
                    from={step.isRight ? 36 : -36}
                    className={`p-3.5 group-hover:border-[#2b3ff2]/35 ${step.isRight ? 'origin-left' : 'origin-right'}`}
                  />
                </div>
              </div>
            )
          })}

          {/* Bottom Right Hashtag */}
          <span className="absolute bottom-2 right-2 text-xs font-medium text-slate-400">
            #buildsmarter
          </span>
        </div>
      </div>
    </MotionConfig>
  )
}
