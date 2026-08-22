import React from 'react'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { Sparkles, BookOpen, Layers, Calendar, GraduationCap } from 'lucide-react'

export interface FloatingNavbarProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  activeTab = 'activities',
  onTabChange
}) => {
  const navItems = [
    { id: 'activities', label: 'Activities Hub', icon: <Layers size={16} /> },
    { id: 'catalog', label: 'Catalogs & Modules', icon: <BookOpen size={16} /> },
    { id: 'planning', label: 'Planning & Séances', icon: <Calendar size={16} /> },
    { id: 'students', label: 'Students & Cohorts', icon: <GraduationCap size={16} /> }
  ]

  return (
    <header
      style={{
        position: 'sticky',
        top: '1.25rem',
        zIndex: 100,
        width: '100%',
        maxWidth: '1200px',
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
          gap: '1rem'
        }}
      >
        {/* Brand Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            cursor: 'pointer'
          }}
          onClick={() => onTabChange?.('activities')}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--md-shape-full)',
              background: 'linear-gradient(135deg, var(--solarized-cyan), var(--solarized-blue))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--caelestia-glow)'
            }}
          >
            <Sparkles size={18} color="#002b36" />
          </div>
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
        </div>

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

        {/* Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
