import React from 'react'

export type BrandLogoSize = 'sm' | 'md' | 'lg'

export interface BrandLogoProps {
  size?: BrandLogoSize
  className?: string
  style?: React.CSSProperties
}

const SIZE_CONFIGS: Record<BrandLogoSize, { apti: string; space: string; gap: string }> = {
  sm: { apti: '1.35rem', space: '1.2rem', gap: '0.15rem' },
  md: { apti: '1.75rem', space: '1.5rem', gap: '0.15rem' },
  lg: { apti: '2.95rem', space: '2.7rem', gap: '0.4rem' }
}

/**
 * AptiSpace brand mark: "Apti" in Milkshake (green) + "Space" in Linear Recursive bold (magenta).
 * Used in the header, card backs, and anywhere the brand logotype appears.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '', style }) => {
  const config = SIZE_CONFIGS[size]

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        userSelect: 'none',
        ...style
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-milkshake)',
          fontSize: config.apti,
          color: 'var(--solarized-green)',
          textShadow: '0 0 14px rgba(133, 153, 0, 0.5)',
          display: 'inline-block'
        }}
      >
        Apti
      </span>
      <span
        style={{
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: "'CASL' 0, 'CRSV' 0, 'MONO' 0, 'wght' 900",
          fontWeight: 900,
          fontSize: config.space,
          color: 'var(--solarized-magenta)',
          textShadow: '0 0 14px rgba(211, 54, 130, 0.5)',
          letterSpacing: '-0.02em',
          marginLeft: config.gap,
          display: 'inline-block'
        }}
      >
        Space
      </span>
    </div>
  )
}
