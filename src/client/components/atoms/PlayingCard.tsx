import React, { useState } from 'react'
import Tilt from 'react-parallax-tilt'
import { Sparkles, RotateCw, ShieldCheck, Cpu } from 'lucide-react'

export type PlayingCardSize = 'nano' | 'medium' | 'full'
export type HoloEffect = 'solarized' | 'holo' | 'foil' | 'none'

export interface PlayingCardProps {
  size?: PlayingCardSize
  front?: React.ReactNode
  back?: React.ReactNode
  children?: React.ReactNode
  isFlipped?: boolean
  onFlip?: (isFlipped: boolean) => void
  enableFlip?: boolean
  enableTilt?: boolean
  holoEffect?: HoloEffect
  className?: string
  style?: React.CSSProperties
}

const SIZE_CONFIGS: Record<
  PlayingCardSize,
  {
    width: string
    height: string
    borderRadius: string
    padding: string
    borderWidth: string
    iconSize: number
  }
> = {
  nano: {
    width: '90px',
    height: '126px', // 5:7 ratio
    borderRadius: '10px',
    padding: '0.5rem',
    borderWidth: '2px',
    iconSize: 16
  },
  medium: {
    width: '260px',
    height: '364px', // 5:7 ratio
    borderRadius: '18px',
    padding: '1.25rem',
    borderWidth: '3px',
    iconSize: 26
  },
  full: {
    width: 'min(440px, 86vw)',
    height: 'min(616px, 78vh)', // 5:7 ratio
    borderRadius: '24px',
    padding: '2rem',
    borderWidth: '4px',
    iconSize: 36
  }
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

  const handleFlip = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    if (!enableFlip) return
    const next = !isFlipped
    setInternalFlipped(next)
    onFlip?.(next)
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

  // Default Back Face Placeholder (Authentic Decorative Card Back)
  const defaultBack = (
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
          backgroundColor: 'rgba(211, 54, 130, 0.15)',
          border: '2px solid var(--solarized-magenta)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(211, 54, 130, 0.35)'
        }}
      >
        <Cpu size={sizeConfig.iconSize} color="var(--solarized-magenta)" />
      </div>

      {size !== 'nano' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-casual)',
              fontSize: size === 'medium' ? '1.25rem' : '1.65rem',
              fontWeight: 800,
              color: 'var(--solarized-magenta)',
              margin: 0
            }}
          >
            Card Back (Verso)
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
            Fully rotated card back with dedicated decorative geometric pattern, solution notes, or metadata.
          </p>
        </div>
      )}
    </div>
  )

  const frontBody = front || children || defaultFront
  const backBody = back || defaultBack

  // Holographic Foil Gradient Overlay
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
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        borderRadius: sizeConfig.borderRadius,
        // Solid opaque card backgrounds to prevent see-through
        backgroundColor: isBack ? 'var(--solarized-base02)' : 'var(--solarized-base03)',
        backgroundImage: isBack
          ? `
            radial-gradient(circle at 50% 50%, rgba(211, 54, 130, 0.15) 0%, transparent 70%),
            repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.02) 0px, rgba(255, 255, 255, 0.02) 2px, transparent 2px, transparent 12px),
            repeating-linear-gradient(-45deg, rgba(42, 161, 152, 0.03) 0px, rgba(42, 161, 152, 0.03) 2px, transparent 2px, transparent 12px)
          `
          : `
            radial-gradient(circle at 20% 20%, rgba(42, 161, 152, 0.15) 0%, transparent 60%),
            radial-gradient(circle at 80% 80%, rgba(38, 139, 210, 0.12) 0%, transparent 60%)
          `,
        border: `${sizeConfig.borderWidth} solid ${isBack ? 'rgba(211, 54, 130, 0.4)' : 'rgba(42, 161, 152, 0.4)'}`,
        boxShadow: `
          0 16px 36px rgba(0, 0, 0, 0.4),
          0 0 24px ${isBack ? 'rgba(211, 54, 130, 0.2)' : 'rgba(42, 161, 152, 0.2)'},
          inset 0 0 20px rgba(0, 0, 0, 0.5)
        `,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: isBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transformStyle: 'preserve-3d',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        userSelect: 'none'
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
          border: `1px solid ${isBack ? 'rgba(211, 54, 130, 0.3)' : 'rgba(42, 161, 152, 0.3)'}`,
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
        style={{
          flex: 1,
          padding: sizeConfig.padding,
          overflowY: 'auto',
          overflowX: 'hidden',
          position: 'relative',
          zIndex: 4,
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--solarized-base01) transparent'
        }}
      >
        {content}
      </div>
    </div>
  )

  const card3DStage = (
    <div
      onClick={enableFlip && size === 'nano' ? handleFlip : undefined}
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
      tiltMaxAngleX={size === 'full' ? 7 : 12}
      tiltMaxAngleY={size === 'full' ? 7 : 12}
      perspective={1400}
      scale={size === 'nano' ? 1.05 : 1.02}
      glareEnable={holoEffect !== 'none'}
      glareMaxOpacity={0.28}
      glareColor="#2aa198"
      glarePosition="all"
      glareBorderRadius={sizeConfig.borderRadius}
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
