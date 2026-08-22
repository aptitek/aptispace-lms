import React, { useEffect, useRef } from 'react'

export interface Blackhole3DProps {
  size?: 'nano' | 'medium' | 'full'
  className?: string
  style?: React.CSSProperties
}

interface StarParticle {
  angle: number
  radiusX: number
  radiusY: number
  speed: number
  color: string
  size: number
  sparklePhase: number
}

interface DustParticle {
  angle: number
  distance: number
  speed: number
  baseAlpha: number
  color: string
  size: number
}

export const Blackhole3D: React.FC<Blackhole3DProps> = ({ size = 'full', className = '', style }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 300)

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth || 300
      height = canvas.height = canvas.parentElement.clientHeight || 300
    }
    window.addEventListener('resize', handleResize)

    // Palette: Solarized Green, Cyan, Blue, Magenta, Yellow
    const colors = ['#859900', '#2aa198', '#268bd2', '#d33682', '#b58900']

    // Generate orbiting 3D stars (4-point sparkle stars with 3D depth)
    const starCount = size === 'nano' ? 6 : size === 'medium' ? 14 : 22
    const stars: StarParticle[] = []
    for (let i = 0; i < starCount; i++) {
      stars.push({
        angle: (i / starCount) * Math.PI * 2 + Math.random() * 0.5,
        radiusX: 62 + Math.random() * 52,
        radiusY: 22 + Math.random() * 18,
        speed: (0.008 + Math.random() * 0.012) * (Math.random() > 0.5 ? 1 : -1),
        color: colors[i % colors.length],
        size: size === 'nano' ? 2 : size === 'medium' ? 3.5 : 4.5,
        sparklePhase: Math.random() * Math.PI * 2
      })
    }

    // Generate Accretion Gas & Dust Particles (differential rotation)
    const dustCount = size === 'nano' ? 100 : size === 'medium' ? 280 : 420
    const dustParticles: DustParticle[] = []
    for (let i = 0; i < dustCount; i++) {
      const distance = 28 + Math.random() * 70 // Distance from singularity
      // Keplerian differential rotation: inner particles rotate significantly faster than outer particles
      const speed = (1.3 / Math.pow(distance, 0.75)) * 0.038
      dustParticles.push({
        angle: Math.random() * Math.PI * 2,
        distance,
        speed,
        baseAlpha: 0.2 + Math.random() * 0.55,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 0.7 + Math.random() * 1.8
      })
    }

    // Draw 4-point concave star
    const drawStar = (x: number, y: number, starSize: number, color: string, alpha: number) => {
      ctx.save()
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha))
      ctx.fillStyle = color
      ctx.shadowColor = color
      ctx.shadowBlur = starSize * 2

      ctx.beginPath()
      ctx.moveTo(x, y - starSize)
      ctx.quadraticCurveTo(x, y, x + starSize, y)
      ctx.quadraticCurveTo(x, y, x, y + starSize)
      ctx.quadraticCurveTo(x, y, x - starSize, y)
      ctx.quadraticCurveTo(x, y, x, y - starSize)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    let time = 0
    const tiltAngle = -0.38 // ~22 degrees tilt
    const diskAspectRatio = 0.35 // 3D perspective projection ratio (Y/X)
    const eventHorizonRadius = 32

    const render = () => {
      time += 0.016
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const scale = Math.min(width, height) / (size === 'nano' ? 150 : size === 'medium' ? 270 : 340)

      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(scale, scale)

      // 1. Subtle Ambient Background Halo
      const haloRadius = 90
      const haloGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, haloRadius)
      haloGrad.addColorStop(0, 'rgba(211, 54, 130, 0.25)')
      haloGrad.addColorStop(0.45, 'rgba(42, 161, 152, 0.12)')
      haloGrad.addColorStop(0.8, 'rgba(133, 153, 0, 0.05)')
      haloGrad.addColorStop(1, 'rgba(0, 43, 54, 0)')

      ctx.fillStyle = haloGrad
      ctx.beginPath()
      ctx.arc(0, 0, haloRadius, 0, Math.PI * 2)
      ctx.fill()

      // 2. Gravitational Lensing Rear Arch (Tight, Thin & Discrete - Close to Event Horizon)
      ctx.save()
      ctx.rotate(tiltAngle)
      ctx.lineWidth = 2.2 // Thin & discrete
      ctx.globalAlpha = 0.7

      const topLensGrad = ctx.createLinearGradient(-40, -25, 40, -25)
      topLensGrad.addColorStop(0, 'rgba(133, 153, 0, 0.85)')
      topLensGrad.addColorStop(0.35, 'rgba(42, 161, 152, 0.95)')
      topLensGrad.addColorStop(0.7, 'rgba(38, 139, 210, 0.9)')
      topLensGrad.addColorStop(1, 'rgba(211, 54, 130, 0.85)')

      ctx.strokeStyle = topLensGrad
      ctx.shadowColor = '#2aa198'
      ctx.shadowBlur = 5
      ctx.beginPath()
      // Upper gravitational lensing arch closely hugging the top boundary of the Event Horizon (radius 32)
      ctx.ellipse(0, -1, 37, 34, 0, Math.PI * 0.98, Math.PI * 2.02, false)
      ctx.stroke()
      ctx.restore()

      // 3. Render Background Half of Orbiting 3D Stars & Dust (Behind the Singularity Z < 0)
      ctx.save()
      ctx.rotate(tiltAngle)

      // Background dust particles (sin(angle) < 0)
      for (const p of dustParticles) {
        p.angle += p.speed
        const sinA = Math.sin(p.angle)
        if (sinA < 0) {
          const cosA = Math.cos(p.angle)
          const px = cosA * p.distance
          const py = sinA * p.distance * diskAspectRatio
          const doppler = 1.0 - cosA * 0.45
          ctx.beginPath()
          ctx.arc(px, py, p.size * 0.8, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = p.baseAlpha * doppler * 0.6
          ctx.fill()
        }
      }

      // Background 3D Stars (sin(angle) < 0)
      for (const star of stars) {
        star.angle += star.speed
        const sinA = Math.sin(star.angle)
        if (sinA < 0) {
          const cosA = Math.cos(star.angle)
          const sx = cosA * star.radiusX
          const sy = sinA * star.radiusY * diskAspectRatio
          const depthScale = 0.75 + (sinA + 1) * 0.15
          const alpha = 0.5 + 0.5 * Math.sin(time * 3 + star.sparklePhase)
          drawStar(sx, sy, star.size * depthScale, star.color, alpha * 0.55)
        }
      }
      ctx.restore()

      // 4. Central Event Horizon & Photon Sphere (3D Shadow Void)
      // Thin crisp photon sphere boundary
      const photonRingGrad = ctx.createLinearGradient(-32, -32, 32, 32)
      photonRingGrad.addColorStop(0, '#859900')
      photonRingGrad.addColorStop(0.5, '#2aa198')
      photonRingGrad.addColorStop(1, '#d33682')

      ctx.save()
      ctx.beginPath()
      ctx.arc(0, 0, eventHorizonRadius + 1.2, 0, Math.PI * 2)
      ctx.strokeStyle = photonRingGrad
      ctx.lineWidth = 1.8
      ctx.shadowColor = '#2aa198'
      ctx.shadowBlur = 8
      ctx.stroke()

      // Jet-Black Singularity Core Void
      ctx.beginPath()
      ctx.arc(0, 0, eventHorizonRadius, 0, Math.PI * 2)
      ctx.fillStyle = '#00141a'
      ctx.shadowColor = '#000000'
      ctx.shadowBlur = 16
      ctx.fill()

      const innerShadow = ctx.createRadialGradient(0, 0, eventHorizonRadius * 0.4, 0, 0, eventHorizonRadius)
      innerShadow.addColorStop(0, '#00080a')
      innerShadow.addColorStop(1, '#00222b')
      ctx.fillStyle = innerShadow
      ctx.beginPath()
      ctx.arc(0, 0, eventHorizonRadius, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // 5. Gravitational Lensing Lower Arch (Tight, Thin & Discrete - Close to Event Horizon)
      ctx.save()
      ctx.rotate(tiltAngle)
      ctx.lineWidth = 1.6
      ctx.globalAlpha = 0.55
      ctx.strokeStyle = topLensGrad
      ctx.shadowColor = '#d33682'
      ctx.shadowBlur = 4
      ctx.beginPath()
      // Lower gravitational lensing arch closely hugging the bottom boundary of the Event Horizon
      ctx.ellipse(0, 1, 36, 33, 0, 0.02, Math.PI * 0.98, false)
      ctx.stroke()
      ctx.restore()

      // 6. Foreground Main Accretion Disk Swirl & Foreground 3D Particles (Z > 0)
      ctx.save()
      ctx.rotate(tiltAngle)

      // Continuous 3D Accretion Rings
      const diskGrad = ctx.createLinearGradient(-90, 0, 90, 0)
      diskGrad.addColorStop(0, '#859900') // Approaching: bright green
      diskGrad.addColorStop(0.35, '#2aa198') // Cyan
      diskGrad.addColorStop(0.75, '#268bd2') // Blue
      diskGrad.addColorStop(1, '#d33682') // Receding: magenta

      // Main Outer Rotating Ribbon (Sleek 4px)
      ctx.lineWidth = 4
      ctx.strokeStyle = diskGrad
      ctx.shadowColor = '#2aa198'
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.ellipse(0, 0, 70, 70 * diskAspectRatio, 0, -0.12, Math.PI + 0.12, false)
      ctx.stroke()

      // Inner Shimmer Dashed Ribbon (Delicate 2px)
      ctx.lineWidth = 2
      ctx.setLineDash([10, 5])
      ctx.lineDashOffset = -time * 24
      ctx.beginPath()
      ctx.ellipse(0, 0, 48, 48 * diskAspectRatio, 0, -0.08, Math.PI + 0.08, false)
      ctx.stroke()
      ctx.setLineDash([])

      // Foreground Gas & Dust Particles (sin(angle) >= 0)
      for (const p of dustParticles) {
        const sinA = Math.sin(p.angle)
        if (sinA >= 0) {
          const cosA = Math.cos(p.angle)
          const px = cosA * p.distance
          const py = sinA * p.distance * diskAspectRatio
          const doppler = 1.0 - cosA * 0.45
          ctx.beginPath()
          ctx.arc(px, py, p.size * (1 + sinA * 0.3), 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = p.baseAlpha * doppler * 0.9
          ctx.fill()
        }
      }

      // Foreground 3D Stars (sin(angle) >= 0)
      for (const star of stars) {
        const sinA = Math.sin(star.angle)
        if (sinA >= 0) {
          const cosA = Math.cos(star.angle)
          const sx = cosA * star.radiusX
          const sy = sinA * star.radiusY * diskAspectRatio
          const depthScale = 1.0 + sinA * 0.4
          const alpha = 0.7 + 0.3 * Math.sin(time * 3 + star.sparklePhase)
          drawStar(sx, sy, star.size * depthScale, star.color, alpha)
        }
      }

      ctx.restore()
      ctx.restore()

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [size])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        ...style
      }}
    />
  )
}
