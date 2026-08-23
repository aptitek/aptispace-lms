import React, { useEffect, useRef } from 'react'

export interface AntigravityBackgroundProps {
  particleCount?: number
  speed?: number
  enableMouseInteraction?: boolean
  className?: string
  style?: React.CSSProperties
}

// Strict Real Star Colors: Dark and Light Theme Palettes (No full white/black)
const STELLAR_COLORS_DARK = [
  { hex: '#fffdf5', weight: 4 }, // Warm Luminous Cream
  { hex: '#fdf6e3', weight: 4 }, // Solarized Base3
  { hex: '#268bd2', weight: 2 }, // Stellar Blue
  { hex: '#b58900', weight: 2 }, // Stellar Yellow
  { hex: '#cb4b16', weight: 1 }, // Stellar Orange
  { hex: '#dc322f', weight: 1 }  // Stellar Red
]

const STELLAR_COLORS_LIGHT = [
  { hex: '#2aa198', weight: 3 }, // Solarized Cyan
  { hex: '#268bd2', weight: 3 }, // Solarized Blue
  { hex: '#6c71c4', weight: 2 }, // Solarized Violet
  { hex: '#d33682', weight: 2 }, // Solarized Magenta
  { hex: '#b58900', weight: 2 }, // Solarized Yellow
  { hex: '#073642', weight: 2 }  // Solarized Deep Teal
]

// Weighted color picker based on active theme
const getRandomStellarColor = (isLight = false) => {
  const palette = isLight ? STELLAR_COLORS_LIGHT : STELLAR_COLORS_DARK
  const totalWeight = palette.reduce((acc, c) => acc + c.weight, 0)
  let random = Math.random() * totalWeight
  for (const c of palette) {
    if (random < c.weight) return c.hex
    random -= c.weight
  }
  return isLight ? '#2aa198' : '#fffdf5'
}

interface WarpStar {
  x: number // Relative to focal center (-width/2 to width/2)
  y: number // Relative to focal center (-height/2 to height/2)
  z: number // Depth distance from viewer (1 to maxZ)
  prevZ: number // Previous depth for smooth motion
  color: string
  baseRadius: number
  rotation: number
  rotationSpeed: number
  opacity: number
  twinkleSpeed: number
  twinkleOffset: number
}

export const AntigravityBackground: React.FC<AntigravityBackgroundProps> = ({
  particleCount = 75,
  speed = 1.2,
  enableMouseInteraction = true,
  className = '',
  style
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const focalOffsetRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let animationFrameId: number
    let dpr = window.devicePixelRatio || 1
    let width = window.innerWidth
    let height = window.innerHeight

    const maxZ = 1200
    const fov = 400

    const resizeCanvas = () => {
      if (!canvas) return
      dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.scale(dpr, dpr)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = width / 2
      const centerY = height / 2
      // Parallax windshield steering offset (max 80px shift)
      focalOffsetRef.current.targetX = ((e.clientX - centerX) / centerX) * 70
      focalOffsetRef.current.targetY = ((e.clientY - centerY) / centerY) * 50
    }

    const handleMouseLeave = () => {
      focalOffsetRef.current.targetX = 0
      focalOffsetRef.current.targetY = 0
    }

    if (enableMouseInteraction) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    // Helper to spawn or reset a star in 3D hyperspace volume
    const spawnStar = (star?: WarpStar): WarpStar => {
      const spread = Math.max(width, height) * 1.2
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      return {
        x: (Math.random() - 0.5) * spread,
        y: (Math.random() - 0.5) * spread,
        z: star ? maxZ : Math.random() * maxZ,
        prevZ: star ? maxZ : Math.random() * maxZ,
        color: getRandomStellarColor(isLight),
        baseRadius: 3 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        opacity: isLight ? 0.4 + Math.random() * 0.5 : 0.2 + Math.random() * 0.7,
        twinkleSpeed: 0.02 + Math.random() * 0.04,
        twinkleOffset: Math.random() * Math.PI * 2
      }
    }

    const stars: WarpStar[] = Array.from({ length: particleCount }, () => spawnStar())

    /**
     * Draw the signature Antigravity curved 4-point concave star
     */
    const drawConcaveStar = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      r: number,
      angle: number,
      color: string,
      alpha: number
    ) => {
      context.save()
      context.translate(cx, cy)
      context.rotate(angle)
      context.globalAlpha = Math.min(1, Math.max(0, alpha))

      // Soft Stellar Glow
      context.shadowColor = color
      context.shadowBlur = r * 1.5

      // Concave 4-Point Star
      context.beginPath()
      context.moveTo(0, -r)
      context.quadraticCurveTo(0, 0, r, 0)
      context.quadraticCurveTo(0, 0, 0, r)
      context.quadraticCurveTo(0, 0, -r, 0)
      context.quadraticCurveTo(0, 0, 0, -r)
      context.closePath()

      context.fillStyle = color
      context.fill()

      // Center Core Glint
      if (r > 4.5) {
        context.shadowBlur = 0
        context.beginPath()
        context.arc(0, 0, r * 0.24, 0, Math.PI * 2)
        const isLight = document.documentElement.getAttribute('data-theme') === 'light'
        context.fillStyle = isLight ? '#073642' : '#fffdf5'
        context.fill()
      }

      context.restore()
    }

    let time = 0

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      time += 1

      // Smooth focal steering towards mouse target
      const focal = focalOffsetRef.current
      focal.x += (focal.targetX - focal.x) * 0.06
      focal.y += (focal.targetY - focal.y) * 0.06

      const centerX = width / 2 + focal.x
      const centerY = height / 2 + focal.y
      const warpSpeed = 2.4 * speed

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i]

        star.prevZ = star.z
        // Hyperspace / snow-in-windshield forward movement
        star.z -= warpSpeed + (maxZ - star.z) * 0.003
        star.rotation += star.rotationSpeed

        // Respawn when star passes viewer or moves out of range
        if (star.z <= 1) {
          Object.assign(star, spawnStar(star))
          continue
        }

        // 3D Perspective Projection to 2D Screen Coordinates
        const k = fov / star.z
        const px = centerX + star.x * k
        const py = centerY + star.y * k

        // Screen boundary check
        if (px < -60 || px > width + 60 || py < -60 || py > height + 60) {
          Object.assign(star, spawnStar(star))
          continue
        }

        // Apparent star size and alpha increases as it approaches the windshield
        const progress = 1 - star.z / maxZ
        const apparentRadius = Math.min(18, Math.max(1.8, star.baseRadius * k * 0.75))
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.15
        const apparentAlpha = Math.min(1, Math.max(0.1, (star.opacity + twinkle) * Math.pow(progress, 0.65)))

        drawConcaveStar(ctx, px, py, apparentRadius, star.rotation, star.color, apparentAlpha)
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      if (enableMouseInteraction) {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [particleCount, speed, enableMouseInteraction])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        ...style
      }}
    />
  )
}
