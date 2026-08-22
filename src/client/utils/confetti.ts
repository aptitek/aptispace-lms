import confetti from 'canvas-confetti'

export interface ConfettiOrigin {
  x: number
  y: number
}

/**
 * Fires a burst of celebration confetti originating from cursor position (or center default).
 */
export const triggerActivityCompletion = (
  originOrEvent?: ConfettiOrigin | React.MouseEvent | MouseEvent
) => {
  let origin: ConfettiOrigin = { x: 0.5, y: 0.6 }

  if (originOrEvent) {
    if ('clientX' in originOrEvent && typeof window !== 'undefined') {
      origin = {
        x: Math.max(0, Math.min(1, originOrEvent.clientX / window.innerWidth)),
        y: Math.max(0, Math.min(1, originOrEvent.clientY / window.innerHeight))
      }
    } else if ('x' in originOrEvent && 'y' in originOrEvent) {
      origin = originOrEvent as ConfettiOrigin
    }
  }

  const count = 110
  const defaults = {
    origin,
    colors: ['#2aa198', '#268bd2', '#d33682', '#b58900', '#859900', '#eee8d5']
  }

  const fire = (particleRatio: number, opts: confetti.Options) => {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    })
  }

  fire(0.25, { spread: 35, startVelocity: 45 })
  fire(0.2, { spread: 65, startVelocity: 35 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.85 })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1, { spread: 120, startVelocity: 45 })
}

export const triggerConfettiCelebration = triggerActivityCompletion
