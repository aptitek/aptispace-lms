import React, { useState, useRef } from 'react'
import Tilt from 'react-parallax-tilt'
import { Sparkles, RotateCw } from 'lucide-react'
import { Blackhole3D } from './Blackhole3D'

export type PlayingCardSize = 'nano' | 'medium' | 'full'
export type HoloEffect = 'none' | 'solarized' | 'holo' | 'cosmic'

export interface PlayingCardProps {
  size?: PlayingCardSize
  front?: React.ReactNode
  back?: React.ReactNode
  children?: React.ReactNode
  isFlipped?: boolean
  onFlip?: (flipped: boolean) => void
  enableFlip?: boolean
  enableTilt?: boolean
  holoEffect?: HoloEffect
  className?: string
  style?: React.CSSProperties
}

// 5:7 Standard Playing Card Dimensions
const SIZE_CONFIGS = {
  nano: {
    width: '120px',
    height: '168px',
    borderRadius: '10px',
    borderWidth: '2px',
    padding: '0.4rem',
    iconSize: 16
  },
  medium: {
    width: '280px',
    height: '392px',
    borderRadius: '16px',
    borderWidth: '2.5px',
    padding: '0.85rem',
    iconSize: 22
  },
  full: {
    width: '380px',
    height: '532px',
    borderRadius: '20px',
    borderWidth: '3px',
    padding: '1.25rem',
    iconSize: 28
  }
}

// Back of the card: 3D rotating blackhole with Milkshake green Apti & Linear Recursive bold magenta Space
export const BlackholeCardBack: React.FC<{ size: PlayingCardSize }> = ({ size }) => {
  const scale = size === 'nano' ? 0.42 : size === 'medium' ? 0.78 : 1.0

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#00141a',
        overflow: 'hidden',
        userSelect: 'none'
      }}
    >
      {/* 3D Relativistic Rotating Blackhole Canvas */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1
        }}
      >
        <Blackhole3D size={size} />
      </div>

      {/* Foreground Typography: "Apti" in Milkshake (green) + "Space" in Linear Recursive bold (magenta) */}
      <div
        style={{
          position: 'relative',
          marginTop: size === 'nano' ? '3.5rem' : size === 'medium' ? '12.5rem' : '20rem',
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
          gap: size === 'nano' ? '0.15rem' : '0.4rem',
          zIndex: 5,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          pointerEvents: 'none'
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-milkshake)',
            fontSize: size === 'nano' ? '1.35rem' : size === 'medium' ? '2.2rem' : '2.95rem',
            color: 'var(--solarized-green)',
            textShadow: '0 0 20px rgba(133, 153, 0, 0.8), 0 0 35px rgba(133, 153, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.95)',
            letterSpacing: '0.02em',
            display: 'inline-block'
          }}
        >
          Apti
        </span>
        <span
          style={{
            fontFamily: 'var(--font-casual)',
            fontVariationSettings: "'CASL' 0, 'CRSV' 0, 'MONO' 0, 'wght' 900",
            fontWeight: 900,
            fontSize: size === 'nano' ? '1.2rem' : size === 'medium' ? '2rem' : '2.7rem',
            color: 'var(--solarized-magenta)',
            textShadow: '0 0 20px rgba(211, 54, 130, 0.8), 0 0 35px rgba(211, 54, 130, 0.4), 0 2px 4px rgba(0, 0, 0, 0.95)',
            letterSpacing: '-0.02em',
            textTransform: 'none',
            display: 'inline-block'
          }}
        >
          Space
        </span>
      </div>
    </div>
  )
}

export const PlayingCard: React.FC<PlayingCardProps> = ({
  size = 'full',
  front,
  back,
  children,
  isFlipped: controlledFlipped,
  onFlip,
  enableFlip = true,
  enableTilt = true,
  holoEffect = 'solarized',
  className = '',
  style
}) => {
  const [internalFlipped, setInternalFlipped] = useState(false)
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped
  const sizeConfig = SIZE_CONFIGS[size]
  const frontScrollRef = useRef<HTMLDivElement>(null)

  const handleFlip = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    if (!enableFlip) return
    const next = !isFlipped
    setInternalFlipped(next)
    onFlip?.(next)
  }

  // Explicit wheel handler ensuring wheel events directly scroll the front face
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (frontScrollRef.current) {
      frontScrollRef.current.scrollTop += e.deltaY
    }
  }

  // Default Front Face Placeholder
  const defaultFront = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: '1.25rem',
        textAlign: 'center',
        color: 'var(--md-sys-color-on-surface)'
      }}
    >
      <div
        style={{
          width: `${sizeConfig.iconSize * 2}px`,
          height: `${sizeConfig.iconSize * 2}px`,
          borderRadius: '50%',
          backgroundColor: 'rgba(42, 161, 152, 0.15)',
          border: '2px solid var(--solarized-cyan)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(42, 161, 152, 0.35)'
        }}
      >
        <Sparkles size={sizeConfig.iconSize} color="var(--solarized-cyan)" />
      </div>

      {size !== 'nano' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-casual)',
              fontSize: size === 'medium' ? '1.25rem' : '1.65rem',
              fontWeight: 800,
              color: 'var(--md-sys-color-on-surface)',
              margin: 0
            }}
          >
            Playing Card Face (Recto)
          </h3>
          <p
            style={{
              fontSize: size === 'medium' ? '0.825rem' : '0.925rem',
              color: 'var(--md-sys-color-on-surface-variant)',
              maxWidth: '300px',
              margin: 0,
              lineHeight: 1.5
            }}
          >
            Solid 3D card stock with standard 5:7 playing card ratio, holographic sheen, and unified layer rotation.
          </p>
        </div>
      )}
    </div>
  )

  // Default Back Face: 3D rotating colorful blackhole + Apti (Milkshake green) + Space (Linear bold magenta)
  const defaultBack = <BlackholeCardBack size={size} />

  const frontBody = front || children || defaultFront
  const backBody = back || defaultBack

  // Holographic Foil Gradient Overlay (pointerEvents: 'none' ensures it never blocks scrolling)
  const renderHoloLayer = () => {
    if (holoEffect === 'none') return null
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          borderRadius: sizeConfig.borderRadius,
          background:
            holoEffect === 'solarized'
              ? 'linear-gradient(135deg, rgba(42, 161, 152, 0.16) 0%, rgba(38, 139, 210, 0.1) 30%, rgba(211, 54, 130, 0.14) 70%, rgba(181, 137, 0, 0.15) 100%)'
              : holoEffect === 'holo'
              ? 'linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.22) 30%, rgba(42,161,152,0.25) 50%, rgba(211,54,130,0.25) 70%, transparent 100%)'
              : 'linear-gradient(140deg, rgba(255,255,255,0.18) 0%, transparent 40%, rgba(255,255,255,0.1) 100%)',
          mixBlendMode: 'overlay',
          zIndex: 3
        }}
      />
    )
  }

  // Individual Card Face (Opaque Physical Slab with Inner Margin & Border)
  const renderFace = (content: React.ReactNode, isBack: boolean) => (
    <div
      onWheel={!isBack ? handleWheel : undefined}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        borderRadius: sizeConfig.borderRadius,
        // Solid opaque card backgrounds
        backgroundColor: isBack ? '#00141a' : 'var(--solarized-base03)',
        backgroundImage: isBack
          ? `
            radial-gradient(circle at 50% 50%, rgba(211, 54, 130, 0.18) 0%, rgba(0, 43, 54, 0.95) 75%),
            repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.015) 0px, rgba(255, 255, 255, 0.015) 2px, transparent 2px, transparent 12px)
          `
          : `
            radial-gradient(circle at 20% 20%, rgba(42, 161, 152, 0.15) 0%, transparent 60%),
            radial-gradient(circle at 80% 80%, rgba(38, 139, 210, 0.12) 0%, transparent 60%)
          `,
        border: `${sizeConfig.borderWidth} solid ${isBack ? 'rgba(211, 54, 130, 0.45)' : 'rgba(42, 161, 152, 0.4)'}`,
        boxShadow: `
          0 16px 36px rgba(0, 0, 0, 0.5),
          0 0 24px ${isBack ? 'rgba(211, 54, 130, 0.25)' : 'rgba(42, 161, 152, 0.2)'},
          inset 0 0 24px rgba(0, 0, 0, 0.6)
        `,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: isBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transformStyle: 'preserve-3d',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      {/* Outer Card Margin Frame / Filigree Border */}
      <div
        style={{
          position: 'absolute',
          top: '6px',
          left: '6px',
          right: '6px',
          bottom: '6px',
          borderRadius: `calc(${sizeConfig.borderRadius} - 4px)`,
          border: `1px solid ${isBack ? 'rgba(211, 54, 130, 0.35)' : 'rgba(42, 161, 152, 0.3)'}`,
          pointerEvents: 'none',
          zIndex: 2
        }}
      />

      {/* Holographic Shimmer */}
      {renderHoloLayer()}

      {/* Flip Button in Top-Right Corner */}
      {enableFlip && size !== 'nano' && (
        <button
          type="button"
          onClick={handleFlip}
          className="spring-tactile"
          title="Flip Card (Recto / Verso)"
          aria-label="Flip Card"
          style={{
            position: 'absolute',
            top: '0.85rem',
            right: '0.85rem',
            zIndex: 10,
            background: isBack ? 'rgba(211, 54, 130, 0.25)' : 'rgba(42, 161, 152, 0.25)',
            border: `1px solid ${isBack ? 'var(--solarized-magenta)' : 'var(--solarized-cyan)'}`,
            borderRadius: 'var(--md-shape-full)',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--solarized-base3)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)'
          }}
        >
          <RotateCw size={16} />
        </button>
      )}

      {/* Scrollable Content Viewport */}
      <div
        ref={!isBack ? frontScrollRef : undefined}
        className="card-scroll-viewport"
        style={{
          flex: '1 1 0%',
          minHeight: 0,
          height: '100%',
          padding: sizeConfig.padding,
          overflowY: 'auto',
          overflowX: 'hidden',
          position: 'relative',
          zIndex: 4,
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(42, 161, 152, 0.5) transparent',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain'
        }}
      >
        {content}
      </div>
    </div>
  )

  const card3DStage = (
    <div
      onClick={enableFlip && size === 'nano' ? handleFlip : undefined}
      onWheel={handleWheel}
      style={{
        width: sizeConfig.width,
        height: sizeConfig.height,
        aspectRatio: '5 / 7',
        perspective: '1400px',
        position: 'relative',
        cursor: enableFlip && size === 'nano' ? 'pointer' : 'default',
        ...style
      }}
      className={className}
    >
      {/* Rotating 3D Chassis containing both physical faces */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.75s cubic-bezier(0.2, 0.85, 0.32, 1.2)',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          borderRadius: sizeConfig.borderRadius
        }}
      >
        {renderFace(frontBody, false)}
        {renderFace(backBody, true)}
      </div>
    </div>
  )

  if (!enableTilt) {
    return card3DStage
  }

  return (
    <Tilt
      tiltMaxAngleX={size === 'full' ? 6 : 10}
      tiltMaxAngleY={size === 'full' ? 6 : 10}
      perspective={1400}
      scale={size === 'nano' ? 1.05 : 1.02}
      glareEnable={false}
      transitionSpeed={400}
      style={{
        width: sizeConfig.width,
        height: sizeConfig.height,
        borderRadius: sizeConfig.borderRadius
      }}
    >
      {card3DStage}
    </Tilt>
  )
}
