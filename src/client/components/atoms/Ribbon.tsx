import React from 'react'

export interface RibbonProps {
  children?: React.ReactNode
  text?: string
  position?: 'top-right' | 'top-left'
  variant?: 'pink' | 'cyan' | 'blue' | 'yellow' | 'violet'
  size?: 'sm' | 'md'
}

export const Ribbon: React.FC<RibbonProps> = ({
  children,
  text = 'ALPHA',
  position = 'top-right',
  variant = 'pink',
  size = 'md'
}) => {
  const getVariantStyles = (): { bg: string; color: string; glow: string } => {
    switch (variant) {
      case 'cyan':
        return {
          bg: 'linear-gradient(135deg, rgba(42, 161, 152, 0.95), rgba(38, 139, 210, 0.95))',
          color: 'var(--solarized-base03)',
          glow: '0 0 14px rgba(42, 161, 152, 0.5)'
        }
      case 'blue':
        return {
          bg: 'linear-gradient(135deg, rgba(38, 139, 210, 0.95), rgba(108, 113, 196, 0.95))',
          color: 'var(--solarized-base3)',
          glow: '0 0 14px rgba(38, 139, 210, 0.5)'
        }
      case 'yellow':
        return {
          bg: 'linear-gradient(135deg, rgba(181, 137, 0, 0.95), rgba(203, 75, 22, 0.95))',
          color: 'var(--solarized-base03)',
          glow: '0 0 14px rgba(181, 137, 0, 0.5)'
        }
      case 'violet':
        return {
          bg: 'linear-gradient(135deg, rgba(108, 113, 196, 0.95), rgba(211, 54, 130, 0.95))',
          color: 'var(--solarized-base3)',
          glow: '0 0 14px rgba(108, 113, 196, 0.5)'
        }
      case 'pink':
      default:
        return {
          bg: 'linear-gradient(135deg, rgba(225, 48, 133, 0.92), rgba(211, 54, 130, 0.95))',
          color: 'var(--solarized-base3)',
          glow: '0 0 16px rgba(211, 54, 130, 0.6)'
        }
    }
  }

  const { bg, color, glow } = getVariantStyles()
  const isTopRight = position === 'top-right'

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: isTopRight ? 0 : 'auto',
        left: !isTopRight ? 0 : 'auto',
        width: size === 'sm' ? '80px' : '96px',
        height: size === 'sm' ? '80px' : '96px',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 5,
        borderTopRightRadius: isTopRight ? 'inherit' : 0,
        borderTopLeftRadius: !isTopRight ? 'inherit' : 0
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: size === 'sm' ? '14px' : '18px',
          right: isTopRight ? (size === 'sm' ? '-30px' : '-32px') : 'auto',
          left: !isTopRight ? (size === 'sm' ? '-30px' : '-32px') : 'auto',
          width: size === 'sm' ? '110px' : '130px',
          transform: isTopRight ? 'rotate(45deg)' : 'rotate(-45deg)',
          textAlign: 'center',
          fontSize: size === 'sm' ? '0.65rem' : '0.72rem',
          fontWeight: 800,
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: 'var(--font-style-casual-expressive)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: size === 'sm' ? '0.2rem 0' : '0.3rem 0',
          background: bg,
          color,
          boxShadow: `0 3px 10px rgba(0, 20, 26, 0.35), ${glow}`,
          borderTop: '1px solid rgba(253, 246, 227, 0.35)',
          borderBottom: '1px solid rgba(0, 20, 26, 0.25)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          userSelect: 'none'
        }}
      >
        {children || text}
      </div>
    </div>
  )
}
