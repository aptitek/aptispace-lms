import React from 'react'

export interface ChipProps {
  label: string
  selected?: boolean
  onClick?: () => void
  icon?: React.ReactNode
  color?: string
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onClick,
  icon,
  color
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="spring-tactile"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.45rem 1rem',
        borderRadius: 'var(--md-shape-full)',
        fontSize: '0.85rem',
        fontWeight: selected ? 700 : 500,
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual)',
        cursor: 'pointer',
        border: selected
          ? `1.5px solid ${color || 'var(--md-sys-color-primary)'}`
          : '1px solid var(--md-sys-color-outline-variant)',
        backgroundColor: selected
          ? color
            ? `${color}25`
            : 'var(--md-sys-color-primary-container)'
          : 'var(--md-sys-color-surface-container)',
        color: selected
          ? color || 'var(--md-sys-color-on-primary-container)'
          : 'var(--md-sys-color-on-surface)',
        transition: 'all var(--md-duration-short) var(--md-motion-effects-default)'
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <span>{label}</span>
    </button>
  )
}
