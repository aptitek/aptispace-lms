import React from 'react'
import { useI18n } from '../../i18n/I18nContext'

export interface FooterProps {
  className?: string
  style?: React.CSSProperties
}

export const Footer: React.FC<FooterProps> = ({ className = '', style }) => {
  const { t } = useI18n()

  return (
    <footer
      className={className}
      style={{
        padding: 'var(--space-8) var(--space-4)',
        textAlign: 'center',
        color: 'var(--md-sys-color-on-surface-variant)',
        fontSize: '0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        flexWrap: 'wrap',
        position: 'relative',
        zIndex: 10,
        ...style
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
          gap: 'var(--space-2)',
          color: 'var(--md-sys-color-on-surface-variant)',
          textDecoration: 'none',
          padding: 'var(--space-2) var(--space-3)',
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
            height: '16px',
            display: 'inline-block',
            verticalAlign: 'middle'
          }}
        />
      </a>
    </footer>
  )
}
