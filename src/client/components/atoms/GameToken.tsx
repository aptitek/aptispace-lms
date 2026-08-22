import React from 'react'
import { GiTrophyCup, GiFlame, GiCrystalShine, GiShield, GiSparkles, GiBookAura } from 'react-icons/gi'

export type GameTokenType = 'xp' | 'streak' | 'achievement' | 'mastery' | 'mana' | 'rank'

export interface GameTokenProps {
  type?: GameTokenType
  value?: string | number
  label?: string
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  interactive?: boolean
}

export const GameToken: React.FC<GameTokenProps> = ({
  type = 'xp',
  value,
  label,
  size = 'md',
  onClick,
  interactive = false
}) => {
  const getTokenConfig = () => {
    switch (type) {
      case 'streak':
        return {
          icon: <GiFlame size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-orange)',
          bg: 'rgba(203, 75, 22, 0.15)',
          border: 'rgba(203, 75, 22, 0.4)'
        }
      case 'achievement':
        return {
          icon: <GiTrophyCup size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-yellow)',
          bg: 'rgba(181, 137, 0, 0.15)',
          border: 'rgba(181, 137, 0, 0.4)'
        }
      case 'mastery':
        return {
          icon: <GiCrystalShine size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-magenta)',
          bg: 'rgba(211, 54, 130, 0.15)',
          border: 'rgba(211, 54, 130, 0.4)'
        }
      case 'mana':
        return {
          icon: <GiBookAura size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-blue)',
          bg: 'rgba(38, 139, 210, 0.15)',
          border: 'rgba(38, 139, 210, 0.4)'
        }
      case 'rank':
        return {
          icon: <GiShield size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-violet)',
          bg: 'rgba(108, 113, 196, 0.15)',
          border: 'rgba(108, 113, 196, 0.4)'
        }
      case 'xp':
      default:
        return {
          icon: <GiSparkles size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />,
          color: 'var(--solarized-cyan)',
          bg: 'rgba(42, 161, 152, 0.15)',
          border: 'rgba(42, 161, 152, 0.4)'
        }
    }
  }

  const { icon, color, bg, border } = getTokenConfig()

  return (
    <div
      onClick={onClick}
      className={interactive ? 'spring-tactile' : ''}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: size === 'sm' ? '0.25rem 0.6rem' : size === 'lg' ? '0.5rem 1rem' : '0.35rem 0.8rem',
        borderRadius: 'var(--md-shape-full)',
        backgroundColor: bg,
        color,
        border: `1px solid ${border}`,
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual-expressive)',
        fontWeight: 700,
        fontSize: size === 'sm' ? '0.75rem' : size === 'lg' ? '1rem' : '0.85rem',
        cursor: interactive ? 'pointer' : 'default',
        boxShadow: `0 0 12px ${bg}`,
        userSelect: 'none'
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>
      {value !== undefined && <span className="m3-mono">{value}</span>}
      {label && <span>{label}</span>}
    </div>
  )
}
