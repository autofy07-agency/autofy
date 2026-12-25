import { forwardRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

const iconButton = 'w-10 h-10 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors'

// Full-size client message. The native <dialog> handles Esc and focus.
export default forwardRef(function TestimonialDialog({ index, onChange, onClose }, ref) {
  const story = testimonials[index]
  const total = testimonials.length
  const go = (step) => onChange((index + step + total) % total)
  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="testimonial-name"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      className="m-auto w-fit max-w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] rounded-2xl bg-white p-0 text-slate-900 shadow-2xl motion-safe:open:animate-pop backdrop:bg-slate-900/60"
    >
      {story && (
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <h3 id="testimonial-name" className="mr-auto font-display font-bold text-base">{story.name}</h3>
            <button type="button" aria-label="Previous message" onClick={() => go(-1)} className={iconButton}>
              <ChevronLeft aria-hidden="true" className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Next message" onClick={() => go(1)} className={iconButton}>
              <ChevronRight aria-hidden="true" className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Close" onClick={close} className={iconButton}>
              <X aria-hidden="true" className="w-4 h-4" />
            </button>
          </div>
          <img
            key={story.id}
            src={`/images/clients/${story.id}.webp`}
            alt={`Chat message from ${story.name}: "${story.quote}"`}
            width="832"
            height="1248"
            className="block w-auto h-auto max-w-full max-h-[calc(100dvh-7.5rem)] rounded-xl ring-1 ring-slate-900/10"
          />
        </div>
      )}
    </dialog>
  )
})
