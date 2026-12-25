import { useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { homeFaqs } from '../../data/faqs'
import { reveal } from '../../utils/reveal'

// Questions live in src/data/faqs.js (also used for the FAQPage schema).
export default function FAQ() {
  const [openIndices, setOpenIndices] = useState([0, 1])

  const toggleFaq = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <section className="cv-auto py-16 sm:py-24 bg-transparent relative">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span className="text-teal-600 font-semibold text-xs tracking-wider uppercase mb-3 block">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx)
            const isQuestionLeft = idx % 2 === 0

            return (
              <m.div
                key={faq.q}
                {...reveal({ y: 14 }, { duration: 0.4, delay: idx * 0.05 }, '-20px')}
                className="space-y-3"
              >
                {/* Question Row (Even = Left, Odd = Right) */}
                <div
                  className={`flex items-center ${
                    isQuestionLeft ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className={`group flex items-center gap-2.5 sm:gap-3 max-w-[90%] sm:max-w-[78%] text-left focus:outline-none ${
                      isQuestionLeft ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Circular Toggle Button (+ / —) */}
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#111318] group-hover:bg-slate-800 text-white flex items-center justify-center shrink-0 text-sm font-medium shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {isOpen ? '—' : '+'}
                    </span>

                    {/* Dark Chat Question Bubble */}
                    <span
                      className={`px-5 sm:px-6 py-3 sm:py-3.5 bg-[#111318] group-hover:bg-[#1b1f27] text-white font-medium text-sm sm:text-base shadow-[0_10px_26px_rgba(15,23,42,0.12)] transition-all duration-300 ${
                        isQuestionLeft
                          ? 'rounded-[24px] rounded-bl-md'
                          : 'rounded-[24px] rounded-br-md'
                      }`}
                    >
                      {faq.q}
                    </span>
                  </button>
                </div>

                {/* Answer Row (Opposite Side Zigzag: Even = Right, Odd = Left) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className={`flex ${
                        isQuestionLeft ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        id={`faq-answer-${idx}`}
                        className={`max-w-[92%] sm:max-w-[72%] bg-white border border-slate-200/75 px-5 sm:px-6 py-4 sm:py-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] text-slate-600 text-sm sm:text-[15px] leading-relaxed ${
                          isQuestionLeft
                            ? 'rounded-[24px] rounded-tr-md'
                            : 'rounded-[24px] rounded-tl-md'
                        }`}
                      >
                        {faq.a}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
                {/* Closed answers stay in the HTML (hidden) so search engines can read them */}
                {!isOpen && (
                  <div id={`faq-answer-${idx}`} hidden>
                    {faq.a}
                  </div>
                )}
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
