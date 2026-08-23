import React, { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'

export interface ThemeToggleProps {
  className?: string
  style?: React.CSSProperties
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  style
}) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const { t } = useI18n()

  useEffect(() => {
    const savedTheme = (localStorage.getItem('aptispace-theme') as 'dark' | 'light') || 'dark'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('aptispace-theme', nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
  }

  const tooltipText = theme === 'dark' ? t('theme.light') : t('theme.dark')

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`spring-tactile ${className}`}
      aria-label={tooltipText}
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
        ...style
      }}
    >
      <div
        className="m3-fade-through"
        key={theme}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {theme === 'dark' ? (
          <Sun size={18} color="var(--solarized-yellow)" />
        ) : (
          <Moon size={18} color="var(--solarized-violet)" />
        )}
      </div>
    </button>
  )
}

