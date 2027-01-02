import { animate, inView, scroll, springValue } from 'framer-motion/dom'

/**
 * Resolves once the page draws at speed. Compiling the glass blocks its first frames, and a timed
 * animation begun before that would be over by the first frame the reader sees.
 */
function framesFlow() {
  return new Promise<void>((resolve) => {
    let last = performance.now()
    let quick = 0
    let left = 60
    const frame = () => {
      const now = performance.now()
      quick = now - last < 50 ? quick + 1 : 0
      last = now
      if (quick === 5 || !left--) return resolve()
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
}

/** Lets the hero's changes run through the factory. The stylesheet holds them at the start until then. */
async function runFactory() {
  await framesFlow()
  document.querySelector<SVGSVGElement>('.factory')!.dataset.running = ''
}

/** Carries a change along the rail above the five steps as the reader scrolls to them. */
function runSteps() {
  const steps = document.querySelector<HTMLElement>('.steps')!
  steps.classList.add('tracked')
  const run = springValue<number>(0, { stiffness: 140, damping: 28 })
  run.on('change', (value) => steps.style.setProperty('--run', String(value)))
  scroll((progress: number) => run.set(progress), { target: steps, offset: ['start 0.95', 'end 0.85'] })
}

/** Fills the internal factory's panel from the left, once it is in view. */
function fillOurs() {
  const ours = document.querySelector<HTMLElement>('.option.ours')!
  ours.style.setProperty('--fill', '0%')
  inView(
    ours,
    () => {
      animate(0, 100, {
        duration: 0.9,
        ease: [0.6, 0, 0.2, 1],
        onUpdate: (value) => ours.style.setProperty('--fill', `${value}%`),
      })
    },
    { amount: 0.35 },
  )
}

/** Without this call, or for a reader who asked for less motion, the page is complete and still. */
export function startMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  void runFactory()
  runSteps()
  fillOurs()
}
