import React from 'react'
import { Shield, Sparkles, Maximize2 } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'
import type { SchoolData } from './SchoolCohortPill'

export interface NanoPassportCardProps {
  firstName: string
  familyName: string
  avatarUrl: string
  selectedSchools?: SchoolData[]
  isFormComplete?: boolean
  onClick?: () => void
  className?: string
  style?: React.CSSProperties
}

export const NanoPassportCard: React.FC<NanoPassportCardProps> = ({
  firstName,
  familyName,
  avatarUrl,
  selectedSchools = [],
  isFormComplete = false,
  onClick,
  className = '',
  style
}) => {
  const { t } = useI18n()
  const displayName = `${firstName} ${familyName}`.trim() || 'Cadet'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`spring-tactile ${className}`}
      title={t('onboarding.expandPassport')}
      aria-label={t('onboarding.dockedAria')}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '0.35rem 0.75rem 0.35rem 0.4rem',
        borderRadius: 'var(--md-shape-full)',
        backgroundColor: 'var(--md-sys-color-surface-container-high)',
        border: '1.5px solid var(--solarized-cyan)',
        boxShadow: '0 0 16px rgba(42, 161, 152, 0.25), var(--caelestia-shadow)',
        color: 'var(--md-sys-color-on-surface)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
    >
      {/* Mini Avatar with Solarized Cyan Halo */}
      <div
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1.5px solid var(--solarized-cyan)',
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          flexShrink: 0,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <img
          src={avatarUrl}
          alt={displayName}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=002b36&color=2aa198`
          }}
        />
      </div>

      {/* Identity Details */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontFamily: 'var(--font-casual)',
            fontSize: '0.8125rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
            maxWidth: '140px',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          <span style={{ color: 'var(--solarized-cyan)' }}>{firstName || 'Cadet'}</span>
          {familyName && <span style={{ color: 'var(--solarized-green)' }}>{familyName}</span>}
        </div>

        {/* Primary School Badge */}
        {selectedSchools.length > 0 ? (
          <span
            style={{
              fontSize: '0.625rem',
              fontWeight: 800,
              padding: '0.1rem 0.4rem',
              borderRadius: 'var(--md-shape-sm)',
              backgroundColor: 'rgba(42, 161, 152, 0.2)',
              color: 'var(--solarized-cyan)',
              border: '1px solid rgba(42, 161, 152, 0.4)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            {selectedSchools[0].shortName}
            {selectedSchools.length > 1 && ` +${selectedSchools.length - 1}`}
          </span>
        ) : (
          <span
            style={{
              fontSize: '0.625rem',
              fontWeight: 800,
              padding: '0.1rem 0.4rem',
              borderRadius: 'var(--md-shape-sm)',
              backgroundColor: 'rgba(181, 137, 0, 0.2)',
              color: 'var(--solarized-yellow)',
              border: '1px solid rgba(181, 137, 0, 0.4)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            {t('onboarding.activeBadge')}
          </span>
        )}
      </div>

      {/* Expand Icon */}
      <Maximize2
        size={13}
        color="var(--solarized-cyan)"
        style={{ opacity: 0.8, flexShrink: 0, marginLeft: '0.1rem' }}
      />
    </button>
  )
}
