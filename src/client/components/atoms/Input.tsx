import React, { useState } from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: React.ReactNode
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  style,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          backgroundColor: 'var(--md-sys-color-surface-container)',
          border: `1.5px solid ${
            isFocused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline-variant)'
          }`,
          borderRadius: 'var(--md-shape-lg)',
          padding: '0.6rem 1rem',
          boxShadow: isFocused ? 'var(--caelestia-glow)' : 'none',
          transition: 'all var(--md-duration-short) var(--md-motion-effects-default)'
        }}
      >
        {icon && (
          <span
            style={{
              color: isFocused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {icon}
          </span>
        )}
        <div style={{ flex: 1 }}>
          {label && (
            <label
              style={{
                display: 'block',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: isFocused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
                fontFamily: 'var(--font-casual)',
                fontVariationSettings: 'var(--font-style-casual)',
                marginBottom: '0.1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em'
              }}
            >
              {label}
            </label>
          )}
          <input
            {...props}
            onFocus={(e) => {
              setIsFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setIsFocused(false)
              onBlur?.(e)
            }}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--md-sys-color-on-surface)',
              fontFamily: 'var(--font-casual)',
              fontVariationSettings: 'var(--font-style-casual)',
              fontSize: '0.95rem',
              ...style
            }}
          />
        </div>
      </div>
    </div>
  )
}
