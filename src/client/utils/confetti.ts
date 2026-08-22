import confetti from 'canvas-confetti'

/**
 * Fires a burst of celebration confetti when completing an LMS activity or evaluation.
 */
export const triggerActivityCompletion = () => {
  const count = 120
  const defaults = {
    origin: { y: 0.7 },
    colors: ['#2aa198', '#268bd2', '#d33682', '#b58900', '#859900']
  }

  const fire = (particleRatio: number, opts: confetti.Options) => {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    })
  }

  fire(0.25, { spread: 26, startVelocity: 55 })
  fire(0.2, { spread: 60 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1, { spread: 120, startVelocity: 45 })
}

export const triggerConfettiCelebration = triggerActivityCompletion
