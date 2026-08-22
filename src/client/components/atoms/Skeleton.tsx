import React from 'react'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'pill' | 'card'
  width?: string | number
  height?: string | number
  borderRadius?: string
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rectangular',
  width,
  height,
  borderRadius,
  className = '',
  style,
  ...props
}) => {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'circular':
        return {
          borderRadius: '50%',
          width: width || '40px',
          height: height || '40px'
        }
      case 'pill':
        return {
          borderRadius: 'var(--md-shape-full)',
          width: width || '80px',
          height: height || '28px'
        }
      case 'text':
        return {
          borderRadius: 'var(--md-shape-xs)',
          width: width || '100%',
          height: height || '1em',
          marginTop: '0.25em',
          marginBottom: '0.25em'
        }
      case 'card':
        return {
          borderRadius: 'var(--md-shape-xl)',
          width: width || '100%',
          height: height || '220px',
          border: '1px solid var(--caelestia-glass-border)'
        }
      case 'rectangular':
      default:
        return {
          borderRadius: borderRadius || 'var(--md-shape-md)',
          width: width || '100%',
          height: height || '48px'
        }
    }
  }

  return (
    <div
      {...props}
      className={`skeleton-shimmer ${className}`}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        ...getVariantStyles(),
        ...style
      }}
      aria-hidden="true"
    />
  )
}
