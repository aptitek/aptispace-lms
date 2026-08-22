import React, { useState } from 'react'
import { PlayingCard, type PlayingCardSize } from '../atoms/PlayingCard'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../i18n/I18nContext'
import { LogOut, Layers } from 'lucide-react'

export const ActivityHubPage: React.FC = () => {
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const [cardSize, setCardSize] = useState<PlayingCardSize>('full')

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--md-sys-color-surface)',
        backgroundImage: `
          radial-gradient(circle at 15% 15%, var(--activity-atom-bg) 0%, transparent 40%),
          radial-gradient(circle at 85% 85%, var(--activity-lab-bg) 0%, transparent 40%)
        `,
        backgroundAttachment: 'fixed',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      {/* 3D Hyperspace Warp / Stellar Background */}
      <AntigravityBackground particleCount={75} speed={1.1} />

      {/* Minimal Top Header / Controls */}
      <header
        style={{
          position: 'sticky',
          top: '1rem',
          zIndex: 50,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand & Active User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/favicon.svg"
            alt="AptiSpace"
            style={{ width: '32px', height: '32px', borderRadius: 'var(--md-shape-sm)' }}
          />
          <span
            style={{
              fontFamily: 'var(--font-casual)',
              fontWeight: 800,
              fontSize: '1.1rem',
              color: 'var(--md-sys-color-on-surface)'
            }}
          >
            AptiSpace <span style={{ color: 'var(--md-sys-color-primary)' }}>LMS</span>
          </span>
        </div>

        {/* Size Switcher Pills & Account Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Size Switcher for Interactive Testing */}
          <div
            style={{
              display: 'inline-flex',
              padding: '0.2rem',
              borderRadius: 'var(--md-shape-full)',
              backgroundColor: 'var(--md-sys-color-surface-container-high)',
              border: '1px solid var(--md-sys-color-outline-variant)'
            }}
          >
            {(['nano', 'medium', 'full'] as PlayingCardSize[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setCardSize(s)}
                className="spring-tactile"
                style={{
                  border: 'none',
                  outline: 'none',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--md-shape-full)',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  fontWeight: cardSize === s ? 700 : 500,
                  fontFamily: 'var(--font-casual)',
                  textTransform: 'capitalize',
                  backgroundColor: cardSize === s ? 'var(--md-sys-color-primary)' : 'transparent',
                  color: cardSize === s ? 'var(--md-sys-color-on-primary)' : 'var(--md-sys-color-on-surface-variant)'
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <LanguageToggle />
          <ThemeToggle />

          {user && (
            <button
              type="button"
              onClick={logout}
              title={t('auth.signOut')}
              aria-label={t('auth.signOut')}
              className="spring-tactile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--md-shape-full)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--md-sys-color-outline-variant)',
                color: 'var(--md-sys-color-on-surface-variant)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-casual)'
              }}
            >
              <LogOut size={14} />
              <span>{t('auth.signOut')}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Canvas: Centered Full Size Playing Card */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1rem',
          position: 'relative',
          zIndex: 10
        }}
      >
        <PlayingCard size={cardSize} />
      </main>

      {/* Footer: Made by aptitek.io • Copyright 2026 */}
      <footer
        style={{
          padding: '2rem 1rem',
          textAlign: 'center',
          color: 'var(--md-sys-color-on-surface-variant)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 10
        }}
      >
        <a
          href="https://aptitek.io"
          target="_blank"
          rel="noopener noreferrer"
          className="spring-tactile"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--md-sys-color-on-surface-variant)',
            textDecoration: 'none',
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}
        >
          <span>{t('footer.madeBy')}</span>
          <img
            src="/aptitek-logo.svg"
            alt="aptitek.io"
            style={{
              height: '17px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }}
          />
        </a>
        <span className="m3-mono" style={{ opacity: 0.8 }}>
          {t('footer.copyright')}
        </span>
      </footer>
    </div>
  )
}
