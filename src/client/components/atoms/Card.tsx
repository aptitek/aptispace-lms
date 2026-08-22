import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'filled' | 'outlined' | 'acrylic'
  interactive?: boolean
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({
  variant = 'acrylic',
  interactive = false,
  children,
  className = '',
  style,
  ...props
}) => {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'acrylic':
        return {
          backgroundColor: 'var(--caelestia-glass-bg)',
          backdropFilter: 'var(--caelestia-glass-blur)',
          WebkitBackdropFilter: 'var(--caelestia-glass-blur)',
          border: '1px solid var(--caelestia-glass-border)',
          boxShadow: 'var(--caelestia-shadow)'
        }
      case 'filled':
        return {
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          border: '1px solid var(--md-sys-color-outline-variant)'
        }
      case 'outlined':
        return {
          backgroundColor: 'var(--md-sys-color-surface)',
          border: '1px solid var(--md-sys-color-outline)'
        }
      case 'elevated':
      default:
        return {
          backgroundColor: 'var(--md-sys-color-surface-container-low)',
          boxShadow: 'var(--caelestia-shadow)'
        }
    }
  }

  return (
    <div
      {...props}
      className={`m3-container-transform ${interactive ? 'spring-tactile' : ''} ${className}`}
      style={{
        borderRadius: 'var(--md-shape-xl)',
        padding: '1.5rem',
        position: 'relative',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'all var(--md-duration-short) var(--md-motion-spring-default)',
        ...getVariantStyles(),
        ...style
      }}
    >
      {interactive && <md-ripple style={{ borderRadius: 'inherit' }} />}
      {variant === 'elevated' && <md-elevation />}
      {children}
    </div>
  )
}
