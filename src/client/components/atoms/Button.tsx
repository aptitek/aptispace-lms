import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'tonal' | 'outlined' | 'elevated' | 'text'
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  fullWidth?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'filled',
  size = 'md',
  icon,
  fullWidth = false,
  style,
  disabled,
  ...props
}) => {
  const getPadding = () => {
    switch (size) {
      case 'sm':
        return '0.4rem 0.9rem'
      case 'lg':
        return '0.85rem 1.75rem'
      case 'md':
      default:
        return '0.65rem 1.25rem'
    }
  }

  const getFontSize = () => {
    switch (size) {
      case 'sm':
        return '0.8125rem'
      case 'lg':
        return '1rem'
      case 'md':
      default:
        return '0.875rem'
    }
  }

  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'tonal':
        return {
          backgroundColor: 'var(--md-sys-color-primary-container)',
          color: 'var(--md-sys-color-on-primary-container)',
          border: '1px solid transparent'
        }
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          color: 'var(--md-sys-color-primary)',
          border: '1.5px solid var(--md-sys-color-outline)'
        }
      case 'elevated':
        return {
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          color: 'var(--md-sys-color-primary)',
          border: '1px solid var(--caelestia-glass-border)',
          boxShadow: 'var(--caelestia-shadow)'
        }
      case 'text':
        return {
          backgroundColor: 'transparent',
          color: 'var(--md-sys-color-primary)',
          border: '1px solid transparent'
        }
      case 'filled':
      default:
        return {
          backgroundColor: 'var(--md-sys-color-primary)',
          color: 'var(--md-sys-color-on-primary)',
          border: '1px solid transparent'
        }
    }
  }

  return (
    <button
      {...props}
      disabled={disabled}
      className="spring-tactile"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        width: fullWidth ? '100%' : 'auto',
        padding: getPadding(),
        fontSize: getFontSize(),
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual)',
        fontWeight: 600,
        borderRadius: 'var(--md-shape-full)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        outline: 'none',
        textDecoration: 'none',
        userSelect: 'none',
        ...getVariantStyles(),
        ...style
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  )
}
