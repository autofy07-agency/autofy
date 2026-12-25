import { m } from 'framer-motion'
import { Heart } from 'lucide-react'

export const settle = [0.22, 1, 0.36, 1]

// Text that arrives one word at a time. Words from `accentFrom` on are coloured.
export function Words({ as: Tag, text, show, delay = 0, step = 0.11, accentFrom = Infinity, className }) {
  return (
    <Tag className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <m.span
            initial={false}
            animate={show ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 12, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease: settle, delay: show ? delay + i * step : 0 }}
            className={`inline-block ${i >= accentFrom ? 'gradient-text pb-[0.15em] -mb-[0.15em]' : ''}`}
          >
            {word}
          </m.span>{' '}
        </span>
      ))}
    </Tag>
  )
}

export function FamilyLine({ show, className }) {
  return (
    <div className={`relative w-fit font-display font-bold tracking-tight leading-[1.15] text-slate-900 ${className}`}>
      <Words as="p" text="They came as clients." show={show} />
      <Words as="p" text="They became family." show={show} delay={0.45} accentFrom={2} />
      <m.span
        aria-hidden="true"
        initial={false}
        animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={show ? { type: 'spring', stiffness: 380, damping: 14, delay: 1 } : { duration: 0.15 }}
        className="absolute bottom-[0.12em] left-full ml-[0.1em]"
      >
        <Heart className="w-[0.8em] h-[0.8em] fill-rose-500 text-rose-500 motion-safe:animate-breathe" />
      </m.span>
    </div>
  )
}
