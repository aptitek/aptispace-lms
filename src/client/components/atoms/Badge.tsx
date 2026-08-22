import React from 'react'
import type { ActivityType } from '../../../shared/types'

export interface BadgeProps {
  children: React.ReactNode
  type?: ActivityType | 'legacy' | 'default'
  size?: 'sm' | 'md'
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  type = 'default',
  size = 'md'
}) => {
  const getBadgeStyle = (): React.CSSProperties => {
    switch (type) {
      case 'atom':
        return {
          backgroundColor: 'var(--activity-atom-bg)',
          color: 'var(--activity-atom-color)',
          borderColor: 'rgba(42, 161, 152, 0.4)'
        }
      case 'lab':
        return {
          backgroundColor: 'var(--activity-lab-bg)',
          color: 'var(--activity-lab-color)',
          borderColor: 'rgba(38, 139, 210, 0.4)'
        }
      case 'evaluation':
        return {
          backgroundColor: 'var(--activity-eval-bg)',
          color: 'var(--activity-eval-color)',
          borderColor: 'rgba(211, 54, 130, 0.4)'
        }
      case 'legacy':
        return {
          backgroundColor: 'var(--activity-legacy-bg)',
          color: 'var(--activity-legacy-color)',
          borderColor: 'rgba(203, 75, 22, 0.4)'
        }
      case 'default':
      default:
        return {
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          color: 'var(--md-sys-color-on-surface-variant)',
          borderColor: 'var(--md-sys-color-outline-variant)'
        }
    }
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: size === 'sm' ? '0.2rem 0.6rem' : '0.3rem 0.8rem',
        fontSize: size === 'sm' ? '0.75rem' : '0.8125rem',
        fontWeight: 600,
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual)',
        borderRadius: 'var(--md-shape-full)',
        border: '1px solid',
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        ...getBadgeStyle()
      }}
    >
      {children}
    </span>
  )
}
