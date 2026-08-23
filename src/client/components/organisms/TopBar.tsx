import React from 'react'
import { BrandLogo } from '../atoms/BrandLogo'
import { SyncStatusBadge } from '../atoms/SyncStatusBadge'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { PlayingCard } from '../atoms/PlayingCard'
import type { SchoolData } from '../molecules/SchoolCohortPill'
import { useI18n } from '../../i18n/I18nContext'
import './TopBar.css'

export interface TopBarProps {
  isDocked?: boolean
  onExpandPassport?: () => void
  passportData?: {
    firstName: string
    familyName: string
    avatarUrl: string
    selectedSchools?: SchoolData[]
    isFormComplete?: boolean
  }
  showSyncBadge?: boolean
  className?: string
  style?: React.CSSProperties
}

export const TopBar: React.FC<TopBarProps> = ({
  isDocked = false,
  onExpandPassport,
  passportData,
  showSyncBadge = true,
  className = '',
  style
}) => {
  const { t } = useI18n()

  return (
    <header className={`topbar-container ${className}`} style={style}>
      {/* Brand Section */}
      <div className="topbar-brand-section">
        <img
          src="/favicon.svg"
          alt="AptiSpace"
          className="topbar-brand-icon"
        />
        <BrandLogo size="md" />
      </div>

      {/* Action Controls & Nano PlayingCard Slot */}
      <div className="topbar-actions-section">
        {/* Nano PlayingCard Dock Slot */}
        {passportData && isDocked && (
          <div
            className="topbar-dock-slot m3-container-transform spring-tactile"
            onClick={onExpandPassport}
            title={t('onboarding.expandPassport')}
            aria-label={t('onboarding.dockedAria')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <PlayingCard
              size="nano"
              holoEffect="solarized"
              enableFlip={false}
              enableTilt={true}
              front={
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '100%',
                    padding: '0.15rem',
                    textAlign: 'center',
                    gap: '0.1rem'
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '1.5px solid var(--solarized-cyan)',
                      backgroundColor: 'var(--md-sys-color-surface-container-high)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 8px rgba(42, 161, 152, 0.4)'
                    }}
                  >
                    <img
                      src={passportData.avatarUrl}
                      alt={`${passportData.firstName} ${passportData.familyName}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          passportData.firstName
                        )}&background=002b36&color=2aa198`
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: '0.55rem',
                      fontFamily: 'var(--font-casual)',
                      fontWeight: 800,
                      color: 'var(--md-sys-color-on-surface)',
                      whiteSpace: 'nowrap',
                      maxWidth: '42px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      lineHeight: 1
                    }}
                  >
                    {passportData.firstName}
                  </span>
                  <span
                    style={{
                      fontSize: '0.45rem',
                      fontWeight: 900,
                      padding: '1px 3px',
                      borderRadius: '3px',
                      backgroundColor: 'rgba(42, 161, 152, 0.25)',
                      color: 'var(--solarized-cyan)',
                      letterSpacing: '0.04em',
                      lineHeight: 1
                    }}
                  >
                    {passportData.selectedSchools?.[0]?.shortName || 'CADET'}
                  </span>
                </div>
              }
            />
          </div>
        )}

        {/* Sync Status Badge */}
        {showSyncBadge && <SyncStatusBadge className="topbar-sync-badge" />}


        {/* Flag Language Selector */}
        <LanguageToggle />

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </header>
  )
}
