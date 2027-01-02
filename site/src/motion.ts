import { animate, inView, scroll, springValue } from 'framer-motion/dom'

const ROW_DELAY = 0.075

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

/**
 * Writes the hero's diff from the top down, each line from its left. The width goes through a
 * variable that only the stylesheet reads: the glass draws its own copy of the diff without the
 * page's rules, so what shows through it is the finished diff and never has to be drawn again.
 */
async function writeChange() {
  const change = document.querySelector<SVGSVGElement>('.change')!
  const edits = [...change.querySelectorAll<SVGRectElement>('.removed, .added')]
  const rows = [...new Set(edits.map((edit) => edit.getAttribute('y')))]

  await framesFlow()
  await Promise.all(
    edits.map((edit) => {
      const row = edit.getAttribute('y')
      const place = edits.filter((other) => other.getAttribute('y') === row).indexOf(edit)
      return animate(0, Number(edit.getAttribute('width')), {
        delay: 0.2 + rows.indexOf(row) * ROW_DELAY + place * 0.12,
        duration: 0.45,
        ease: [0.2, 0.7, 0.2, 1],
        onUpdate: (width) => edit.style.setProperty('--written', `${width}px`),
      })
    }),
  )
  change.dataset.written = ''
}

/** Carries a change along the rail above the five steps as the reader scrolls to them. */
function runSteps() {
  const steps = document.querySelector<HTMLElement>('.steps')!
  steps.classList.add('tracked')
  const run = springValue<number>(0, { stiffness: 140, damping: 28 })
  run.on('change', (value) => steps.style.setProperty('--run', String(value)))
  scroll((progress: number) => run.set(progress), { target: steps, offset: ['start 0.95', 'end 0.85'] })
}

/** Fills the internal factory's panel from the left, as the diff's added lines are, once it is in view. */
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
  void writeChange()
  runSteps()
  fillOurs()
}
