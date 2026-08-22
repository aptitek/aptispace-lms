import confettiModule from 'canvas-confetti'

export interface ConfettiOrigin {
  x: number
  y: number
}

// Robust ESM/CJS interop helper for canvas-confetti
const getConfettiFunction = () => {
  if (typeof confettiModule === 'function') {
    return confettiModule
  }
  if (confettiModule && typeof (confettiModule as any).default === 'function') {
    return (confettiModule as any).default
  }
  if (typeof window !== 'undefined' && typeof (window as any).confetti === 'function') {
    return (window as any).confetti
  }
  return null
}

/**
 * Fires a burst of celebration confetti originating from cursor position (or center default).
 */
export const triggerActivityCompletion = (
  originOrEvent?: ConfettiOrigin | React.MouseEvent | MouseEvent
) => {
  if (typeof window === 'undefined') return

  const confettiFn = getConfettiFunction()
  if (!confettiFn) return

  let origin: ConfettiOrigin = { x: 0.5, y: 0.6 }

  if (originOrEvent) {
    if ('clientX' in originOrEvent) {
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

  const fire = (particleRatio: number, opts: Record<string, unknown>) => {
    try {
      confettiFn({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      })
    } catch {
      // Safe fallback
    }
  }

  fire(0.25, { spread: 35, startVelocity: 45 })
  fire(0.2, { spread: 65, startVelocity: 35 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.85 })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1, { spread: 120, startVelocity: 45 })
}

export const triggerConfettiCelebration = triggerActivityCompletion
