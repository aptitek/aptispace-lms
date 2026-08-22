import React from 'react'
import { FloatingNavbar } from '../organisms/FloatingNavbar'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { useI18n } from '../../i18n/I18nContext'

export interface LmsLayoutProps {
  children: React.ReactNode
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export const LmsLayout: React.FC<LmsLayoutProps> = ({
  children,
  activeTab = 'activities',
  onTabChange
}) => {
  const { t } = useI18n()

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
        paddingBottom: '4rem',
        position: 'relative'
      }}
    >
      {/* 4-Point Star Antigravity Physics Background (Solarized Colors) */}
      <AntigravityBackground starCount={45} speed={0.85} />

      <FloatingNavbar activeTab={activeTab} onTabChange={onTabChange} />

      <main
        style={{
          flex: 1,
          maxWidth: '1240px',
          width: '100%',
          margin: '2rem auto 0',
          padding: '0 1.25rem'
        }}
      >
        {children}
      </main>

      {/* Made by aptitek.io • Copyright 2026 */}
      <footer
        style={{
          marginTop: '4rem',
          textAlign: 'center',
          color: 'var(--md-sys-color-on-surface-variant)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap'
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
            padding: '0.45rem 1rem',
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
              height: '18px',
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
