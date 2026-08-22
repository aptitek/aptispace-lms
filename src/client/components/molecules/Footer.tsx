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
    </footer>
  )
}
