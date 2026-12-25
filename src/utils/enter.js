// Entrance animations as plain CSS (keyframes live in src/index.css).
// They start with the first paint of the prerendered HTML, so content is not
// held back until the JavaScript bundle has downloaded and hydrated.
//
//   style={enter({ from: 'translateY(30px)', duration: 0.6, delay: 0.1 })}
//
// `from` is the starting transform; leave it out to fade only.
// `loop` keeps a CSS loop running alongside the entrance.
export function enter({ from, duration, delay = 0, ease = 'ease-in-out', loop }) {
  const entrance = `${from ? 'enterMove' : 'enterFade'} ${duration}s ${ease} ${delay}s backwards`
  return {
    animation: loop ? `${loop}, ${entrance}` : entrance,
    ...(from && { '--enter-from': from }),
  }
}
