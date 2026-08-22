import React from 'react'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { GameToken } from '../atoms/GameToken'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../i18n/I18nContext'
import {
  BookOpen,
  Layers,
  Calendar,
  GraduationCap,
  LogOut
} from 'lucide-react'

export interface FloatingNavbarProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  activeTab = 'activities',
  onTabChange
}) => {
  const { user, logout } = useAuth()
  const { t } = useI18n()

  const navItems = [
    { id: 'activities', label: t('navbar.activities'), icon: <Layers size={16} /> },
    { id: 'catalog', label: t('navbar.catalog'), icon: <BookOpen size={16} /> },
    { id: 'planning', label: t('navbar.planning'), icon: <Calendar size={16} /> },
    { id: 'students', label: t('navbar.students'), icon: <GraduationCap size={16} /> }
  ]

  return (
    <header
      style={{
        position: 'sticky',
        top: '1.25rem',
        zIndex: 100,
        width: '100%',
        maxWidth: '1240px',
        margin: '0 auto',
        padding: '0 1rem'
      }}
    >
      <nav
        className="caelestia-acrylic"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.65rem 1.25rem',
          borderRadius: 'var(--md-shape-full)',
          gap: '1rem',
          flexWrap: 'wrap'
        }}
      >
        {/* Brand Logo Button with Favicon */}
        <button
          type="button"
          onClick={() => onTabChange?.('activities')}
          className="spring-tactile"
          aria-label="AptiSpace LMS Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <img
            src="/favicon.svg"
            alt="AptiSpace Icon"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--md-shape-sm)',
              boxShadow: 'var(--caelestia-glow)'
            }}
          />
          <div>
            <h1
              style={{
                fontFamily: 'var(--font-casual)',
                fontVariationSettings: 'var(--font-style-casual-expressive)',
                fontSize: '1.125rem',
                fontWeight: 800,
                color: 'var(--md-sys-color-on-surface)',
                lineHeight: 1.1
              }}
            >
              AptiSpace <span style={{ color: 'var(--md-sys-color-primary)' }}>LMS</span>
            </h1>
          </div>
        </button>

        {/* Navigation Items (Caelestia Pills) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            padding: '0.25rem',
            borderRadius: 'var(--md-shape-full)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange?.(item.id)}
                className="spring-tactile"
                aria-pressed={isActive}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.45rem 1rem',
                  borderRadius: 'var(--md-shape-full)',
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                  fontSize: '0.8125rem',
                  fontWeight: isActive ? 700 : 500,
                  fontFamily: 'var(--font-casual)',
                  fontVariationSettings: 'var(--font-style-casual)',
                  backgroundColor: isActive ? 'var(--md-sys-color-primary)' : 'transparent',
                  color: isActive
                    ? 'var(--md-sys-color-on-primary)'
                    : 'var(--md-sys-color-on-surface-variant)',
                  boxShadow: isActive ? 'var(--caelestia-glow)' : 'none',
                  transition: 'all var(--md-duration-short) var(--md-motion-spring-fast)'
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* User Session, Gamification Tokens, Language & Theme Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {user ? (
            <>
              {/* Gamified Status Tokens */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <GameToken type="streak" value="7d" size="sm" />
                <GameToken type="xp" value="850 XP" size="sm" />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  backgroundColor: 'var(--md-sys-color-surface-container-high)',
                  padding: '0.3rem 0.65rem 0.3rem 0.3rem',
                  borderRadius: 'var(--md-shape-full)',
                  border: '1px solid var(--md-sys-color-outline-variant)'
                }}
              >
                <img
                  src={`https://github.com/${user.githubId || 'ghost'}.png`}
                  alt={user.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none'
                  }}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: 'var(--md-shape-full)',
                    border: '1px solid var(--md-sys-color-outline)'
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                    @{user.githubId || user.name}
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: user.role === 'admin' ? 'var(--solarized-cyan)' : 'var(--solarized-blue)'
                    }}
                  >
                    {user.role}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  title={t('auth.signOut')}
                  aria-label={t('auth.signOut')}
                  className="spring-tactile"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--md-sys-color-on-surface-variant)',
                    cursor: 'pointer',
                    padding: '0.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '0.25rem'
                  }}
                >
                  <LogOut size={15} />
                </button>
              </div>
            </>
          ) : null}

          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
