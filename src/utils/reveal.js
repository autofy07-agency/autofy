// Framer Motion props that fade/slide an element in once, when it scrolls into view.
//
//   <motion.p {...reveal({ y: 20 }, { duration: 0.5 })}>
//
// `from` is the starting position; `margin` shifts the point where it triggers.
export const reveal = (from, transition, margin) => ({
  initial: { opacity: 0, ...from },
  whileInView: Object.fromEntries([['opacity', 1], ...Object.keys(from).map((key) => [key, key === 'scale' ? 1 : 0])]),
  viewport: { once: true, ...(margin && { margin }) },
  ...(transition && { transition }),
})
