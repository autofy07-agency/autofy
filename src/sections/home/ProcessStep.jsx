import { m } from 'framer-motion'
import { Words, settle } from './clientText'

const pop = { type: 'spring', stiffness: 380, damping: 18 }

// Grey while waiting; turns blue with one pulse when the road reaches it.
export function StepNumber({ number, reached, className }) {
  return (
    <span className="relative block w-full h-full">
      <m.span
        aria-hidden="true"
        initial={false}
        animate={reached ? { scale: 2.1, opacity: [0.45, 0] } : { scale: 1, opacity: 0 }}
        transition={{ duration: 0.8, ease: settle }}
        className="absolute inset-0 rounded-full bg-[#2b3ff2]"
      />
      <m.span
        initial={false}
        animate={{ scale: reached ? 1 : 0.8 }}
        transition={pop}
        className={`absolute inset-0 rounded-full font-display font-bold flex items-center justify-center ring-white transition-colors duration-300 ${
          reached ? 'bg-[#2b3ff2] text-white' : 'bg-slate-100 text-slate-500'
        } ${className}`}
      >
        {number}
      </m.span>
    </span>
  )
}

// The box slides in from `from` px, then its icon, title and text arrive.
export function StepBox({ step, reached, current, from, className }) {
  return (
    <m.div
      initial={false}
      animate={reached ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: from, scale: 0.96 }}
      transition={{ duration: 0.6, ease: settle, delay: reached ? 0.1 : 0 }}
      className={`bg-white rounded-2xl border transition-[border-color,box-shadow] duration-500 ${
        current ? 'border-[#2b3ff2]/40 shadow-[0_14px_34px_rgba(43,63,242,0.13)]' : 'border-slate-200/80 shadow-none'
      } ${className}`}
    >
      <div className="flex items-center gap-2.5 mb-1.5">
        <div className="w-8 h-8 rounded-lg bg-[#f1f3fe] flex items-center justify-center shrink-0">
          <m.span
            initial={false}
            animate={reached ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -50 }}
            transition={{ ...pop, delay: reached ? 0.3 : 0 }}
          >
            <step.icon className="w-4 h-4 text-[#2b3ff2]" />
          </m.span>
        </div>
        <Words
          as="h3" text={step.title} show={reached} delay={0.32}
          className="font-display font-bold text-base text-[#111633] group-hover:text-[#2b3ff2] transition-colors duration-300"
        />
      </div>
      <Words as="p" text={step.desc} show={reached} delay={0.42} step={0.055} className="text-slate-500 text-xs leading-relaxed" />
    </m.div>
  )
}
