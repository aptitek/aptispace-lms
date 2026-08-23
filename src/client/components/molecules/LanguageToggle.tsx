import React from 'react'
import { useI18n } from '../../i18n/I18nContext'

// Crisp SVG Flag for UK (English)
const UkFlag: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}
    aria-hidden="true"
  >
    <clipPath id="uk-circle">
      <circle cx="16" cy="16" r="16" />
    </clipPath>
    <g clipPath="url(#uk-circle)">
      {/* Blue background */}
      <rect width="32" height="32" fill="#012169" />
      {/* White diagonal cross */}
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#fdf6e3" strokeWidth="5.5" />
      {/* Red diagonal cross */}
      <path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" strokeWidth="2.5" />
      {/* White straight cross */}
      <path d="M16 0 V32 M0 16 H32" stroke="#fdf6e3" strokeWidth="9" />
      {/* Red straight cross */}
      <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth="5" />
    </g>
  </svg>
)

// Crisp SVG Flag for France (French)
const FrFlag: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}
    aria-hidden="true"
  >
    <clipPath id="fr-circle">
      <circle cx="16" cy="16" r="16" />
    </clipPath>
    <g clipPath="url(#fr-circle)">
      <rect x="0" width="10.66" height="32" fill="#002654" />
      <rect x="10.66" width="10.68" height="32" fill="#fdf6e3" />
      <rect x="21.34" width="10.66" height="32" fill="#ED2939" />
    </g>
  </svg>
)

export interface LanguageToggleProps {
  className?: string
  style?: React.CSSProperties
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  className = '',
  style
}) => {
  const { locale, toggleLocale, t } = useI18n()

  const tooltipText = locale === 'fr' ? t('theme.switchToEnglish') : t('theme.switchToFrench')

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={`spring-tactile ${className}`}
      aria-label={t('theme.languageAria')}
      title={tooltipText}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.4rem',
        minWidth: '38px',
        minHeight: '38px',
        borderRadius: 'var(--md-shape-full)',
        backgroundColor: 'var(--md-sys-color-surface-container-high)',
        color: 'var(--md-sys-color-on-surface)',
        border: '1px solid var(--caelestia-glass-border)',
        cursor: 'pointer',
        boxShadow: 'var(--caelestia-shadow)',
        position: 'relative',
        ...style
      }}
    >
      <div
        className="m3-fade-through"
        key={locale}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 1px 3px rgba(0, 20, 26, 0.3))'
        }}
      >
        {locale === 'en' ? <UkFlag size={20} /> : <FrFlag size={20} />}
      </div>
    </button>
  )
}

