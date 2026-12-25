import { useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import ClientsRow from './ClientsRow'
import ClientsStage from './ClientsStage'
import TestimonialDialog from './TestimonialDialog'

// Client messages, from src/data/testimonials.js. Phones and tablets get a
// self-scrolling row, larger screens the pinned card animation (CSS picks one).
export default function Testimonials() {
  const dialogRef = useRef(null)
  const openedByPointer = useRef(false)
  const [activeIndex, setActiveIndex] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const open = (index, event) => {
    openedByPointer.current = event.detail > 0
    setActiveIndex(index)
    setIsOpen(true)
    dialogRef.current?.showModal()
  }
  // Closing hands focus back to the card. Only keyboard users need its outline.
  const handleClose = () => {
    setIsOpen(false)
    if (openedByPointer.current) document.activeElement?.blur()
  }

  return (
    <MotionConfig reducedMotion="user">
      <ClientsRow paused={isOpen} onOpen={open} />
      <ClientsStage onOpen={open} />
      <TestimonialDialog ref={dialogRef} index={activeIndex} onChange={setActiveIndex} onClose={handleClose} />
    </MotionConfig>
  )
}
