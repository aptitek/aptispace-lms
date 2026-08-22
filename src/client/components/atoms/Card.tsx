import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'acrylic' | 'filled' | 'outlined'
  interactive?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'acrylic',
  interactive = false,
  className = '',
  style,
  ...props
}) => {
  const getCardClasses = () => {
    const classes = []
    if (variant === 'acrylic') {
      classes.push(interactive ? 'caelestia-acrylic-interactive' : 'caelestia-acrylic')
    }
    return classes.join(' ')
  }

  const getBaseStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'filled':
        return {
          backgroundColor: 'var(--md-sys-color-surface-container)',
          border: '1px solid var(--md-sys-color-outline-variant)'
        }
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          border: '1.5px solid var(--md-sys-color-outline)'
        }
      case 'acrylic':
      default:
        return {}
    }
  }

  return (
    <div
      {...props}
      className={`${getCardClasses()} ${className}`}
      style={{
        borderRadius: 'var(--md-shape-xl)',
        padding: '1.5rem',
        ...getBaseStyles(),
        ...style
      }}
    >
      {children}
    </div>
  )
}
