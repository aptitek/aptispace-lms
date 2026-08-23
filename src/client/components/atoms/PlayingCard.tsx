import React, { useState, useRef } from 'react'
import TiltComponent from 'react-parallax-tilt'
import { Sparkles, RotateCw } from 'lucide-react'
import { Blackhole3D } from './Blackhole3D'
import { BrandLogo } from './BrandLogo'
import { useI18n } from '../../i18n/I18nContext'

// Safe interop for React Parallax Tilt component
const Tilt = ((TiltComponent as any)?.default || TiltComponent) as typeof TiltComponent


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
    width: '48px',
    height: '68px',
    borderRadius: 'var(--md-shape-sm)',
    borderWidth: '1.5px',
    padding: 'var(--space-1)',
    iconSize: 12
  },
  medium: {
    width: '280px',
    height: '392px',
    borderRadius: 'var(--md-shape-lg)',
    borderWidth: '1.5px',
    padding: 'var(--space-4)',
    iconSize: 24
  },
  full: {
    width: '384px',
    height: '536px',
    borderRadius: 'var(--md-shape-xl)',
    borderWidth: '1.5px',
    padding: 'var(--space-5)',
    iconSize: 28
  }
}

// Back of the card: 3D rotating blackhole with Milkshake green Apti & Linear Recursive bold magenta Space
export const BlackholeCardBack: React.FC<{ size: PlayingCardSize }> = ({ size }) => {
  const scale = size === 'nano' ? 0.28 : size === 'medium' ? 0.78 : 1.0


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

      {/* Foreground Brand Typography */}
      <div
        style={{
          position: 'relative',
          marginTop: size === 'nano' ? '3.5rem' : size === 'medium' ? '12.5rem' : '20rem',
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
          zIndex: 5,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          pointerEvents: 'none'
        }}
      >
        <BrandLogo
          size={size === 'nano' ? 'sm' : 'lg'}
          style={{
            filter: 'drop-shadow(0 2px 4px rgba(0, 20, 26, 0.95))'
          }}
        />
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
  const { t } = useI18n()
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

  // Explicit smooth momentum wheel handler
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (frontScrollRef.current) {
      frontScrollRef.current.scrollBy({
        top: e.deltaY * 0.9,
        behavior: 'smooth'
      })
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
          border: '1.5px solid var(--solarized-cyan)',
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
            {t('card.placeholderTitle')}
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
            {t('card.placeholderDesc')}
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
              ? 'linear-gradient(135deg, rgba(42, 161, 152, 0.14) 0%, rgba(38, 139, 210, 0.08) 30%, rgba(211, 54, 130, 0.12) 70%, rgba(181, 137, 0, 0.12) 100%)'
              : holoEffect === 'holo'
              ? 'linear-gradient(115deg, transparent 0%, rgba(253, 246, 227, 0.18) 30%, rgba(42,161,152,0.2) 50%, rgba(211,54,130,0.2) 70%, transparent 100%)'
              : 'linear-gradient(140deg, rgba(253, 246, 227, 0.15) 0%, transparent 40%, rgba(253, 246, 227, 0.08) 100%)',
          mixBlendMode: 'overlay',
          zIndex: 3
        }}
      />
    )
  }

  // Individual Card Face (Clean Physical Slab with a Single Crisp Outer Border)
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
        // Solid opaque/acrylic card backgrounds with semantic tokens
        backgroundColor: isBack ? 'var(--solarized-base03)' : 'var(--caelestia-glass-bg)',
        backdropFilter: isBack ? 'none' : 'var(--caelestia-blur)',
        WebkitBackdropFilter: isBack ? 'none' : 'var(--caelestia-blur)',
        border: `${sizeConfig.borderWidth} solid ${isBack ? 'rgba(211, 54, 130, 0.5)' : 'var(--caelestia-glass-border)'}`,
        boxShadow: isBack
          ? '0 12px 32px rgba(0, 20, 26, 0.55), 0 0 20px rgba(211, 54, 130, 0.2)'
          : 'var(--caelestia-shadow), 0 0 20px rgba(42, 161, 152, 0.18)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: isBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transformStyle: 'preserve-3d',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      {/* Holographic Shimmer */}
      {renderHoloLayer()}

      {/* Flip Button in Top-Right Corner */}
      {enableFlip && size !== 'nano' && (
        <button
          type="button"
          onClick={handleFlip}
          className="spring-tactile"
          title={t('card.flipTooltip')}
          aria-label={t('card.flipAria')}
          style={{
            position: 'absolute',
            top: '0.85rem',
            right: '0.85rem',
            zIndex: 10,
            background: isBack ? 'rgba(211, 54, 130, 0.25)' : 'rgba(42, 161, 152, 0.25)',
            border: `1px solid ${isBack ? 'var(--solarized-magenta)' : 'var(--solarized-cyan)'}`,
            borderRadius: 'var(--md-shape-full)',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--md-sys-color-on-surface)',
            boxShadow: 'var(--caelestia-shadow)',
            backdropFilter: 'blur(8px)'
          }}
        >
          <RotateCw size={15} />
        </button>
      )}

      {/* Content Viewport */}
      {isBack ? (
        <div style={{ width: '100%', height: '100%', position: 'relative', zIndex: 4 }}>
          {content}
        </div>
      ) : (
        <div
          ref={frontScrollRef}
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
      )}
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
