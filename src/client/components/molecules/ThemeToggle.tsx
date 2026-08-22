import React, { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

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

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="spring-tactile"
      aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 0.9rem',
        borderRadius: 'var(--md-shape-full)',
        backgroundColor: 'var(--md-sys-color-surface-container-high)',
        color: 'var(--md-sys-color-on-surface)',
        border: '1px solid var(--caelestia-glass-border)',
        cursor: 'pointer',
        fontSize: '0.8125rem',
        fontFamily: 'var(--font-casual)',
        fontVariationSettings: 'var(--font-style-casual)',
        fontWeight: 600,
        boxShadow: 'var(--caelestia-shadow)'
      }}
    >
      {theme === 'dark' ? (
        <>
          <Sun size={16} color="var(--solarized-yellow)" />
          <span>Solarized Light</span>
        </>
      ) : (
        <>
          <Moon size={16} color="var(--solarized-violet)" />
          <span>Solarized Dark</span>
        </>
      )}
    </button>
  )
}
