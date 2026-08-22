import React from 'react'
import { useI18n } from '../../i18n/I18nContext'
import { Languages } from 'lucide-react'

export const LanguageToggle: React.FC = () => {
  const { locale, toggleLocale } = useI18n()

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="spring-tactile"
      aria-label={`Change language, current is ${locale.toUpperCase()}`}
      title={locale === 'fr' ? 'Switch to English' : 'Passer en Français'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.5rem 0.85rem',
        borderRadius: 'var(--md-shape-full)',
        backgroundColor: 'var(--md-sys-color-surface-container-high)',
        color: 'var(--md-sys-color-on-surface)',
        border: '1px solid var(--caelestia-glass-border)',
        cursor: 'pointer',
        fontSize: '0.8125rem',
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual)',
        fontWeight: 700,
        boxShadow: 'var(--caelestia-shadow)'
      }}
    >
      <Languages size={15} color="var(--md-sys-color-primary)" />
      <span style={{ letterSpacing: '0.04em' }}>{locale.toUpperCase()}</span>
    </button>
  )
}
