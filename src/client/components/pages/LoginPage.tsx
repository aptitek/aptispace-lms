import React, { useState } from 'react'
import { Card } from '../atoms/Card'
import { Ribbon } from '../atoms/Ribbon'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { Footer } from '../molecules/Footer'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../i18n/I18nContext'
import { AlertCircle, Shield, GraduationCap, Sparkles } from 'lucide-react'
import { MOCK_ADMIN_PERSONA, MOCK_STUDENT_PERSONA } from '../../../shared'

// Crisp GitHub SVG Icon
const GithubIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = 'currentColor' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

export const LoginPage: React.FC = () => {
  const { loginWithGithub, loginWithPersona } = useAuth()
  const { t } = useI18n()
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false)
  const [activePersona, setActivePersona] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleLogin = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault()
    if (isAuthenticating) return

    setErrorMsg(null)
    setIsAuthenticating(true)
    setActivePersona('github')
    try {
      await loginWithGithub('aptitek')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('auth.loginFailed'))
      setIsAuthenticating(false)
      setActivePersona(null)
    }
  }

  const handlePersonaLogin = async (personaKey: 'admin' | 'student') => {
    if (isAuthenticating) return

    setErrorMsg(null)
    setIsAuthenticating(true)
    setActivePersona(personaKey)
    try {
      await loginWithPersona(personaKey)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('auth.loginFailed'))
      setIsAuthenticating(false)
      setActivePersona(null)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--md-sys-color-surface)',
        backgroundImage: `
          radial-gradient(circle at 20% 20%, var(--activity-atom-bg) 0%, transparent 45%),
          radial-gradient(circle at 80% 80%, var(--activity-lab-bg) 0%, transparent 45%)
        `,
        backgroundAttachment: 'fixed',
        padding: '2rem 1rem',
        position: 'relative'
      }}
    >
      {/* 4-Point Star Antigravity Physics Background */}
      <AntigravityBackground particleCount={70} speed={1.1} />

      {/* Top Floating Controls */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <LanguageToggle />
        <ThemeToggle />
      </div>

      {/* Simplified Clean Login Card with Pink Alpha Ribbon */}
      <div style={{ maxWidth: '480px', width: '100%', position: 'relative' }}>
        <Card
          variant="acrylic"
          className="m3-container-transform"
          style={{
            padding: '2.5rem 2rem',
            textAlign: 'center',
            border: '1px solid var(--caelestia-glass-border)',
            boxShadow: 'var(--caelestia-shadow), var(--caelestia-glow)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Pink Alpha Ribbon in Corner */}
          <Ribbon text={t('common.alpha')} variant="pink" position="top-right" />

          {/* AptiSpace Brand Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <img
              src="/aptispace-logo.svg"
              alt={t('auth.signInTitle')}
              style={{
                height: '64px',
                maxWidth: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 0 16px rgba(42, 161, 152, 0.25))'
              }}
            />
          </div>

          <p
            style={{
              color: 'var(--md-sys-color-on-surface-variant)',
              fontSize: '0.95rem',
              lineHeight: 1.5,
              marginBottom: '1.75rem'
            }}
          >
            {t('auth.signInSubtitle')}
          </p>

          {/* Error feedback if any */}
          {errorMsg && (
            <div
              className="m3-fade-through"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'rgba(220, 50, 47, 0.15)',
                color: 'var(--solarized-red)',
                border: '1px solid var(--solarized-red)',
                borderRadius: 'var(--md-shape-md)',
                padding: '0.75rem 1rem',
                fontSize: '0.85rem',
                marginBottom: '1.5rem',
                textAlign: 'left'
              }}
            >
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Primary SSO Button */}
          <md-filled-button
            disabled={isAuthenticating ? true : undefined}
            onClick={handleLogin}
            class="spring-tactile"
            style={{
              width: '100%',
              fontSize: '1rem',
              fontWeight: 700,
              fontFamily: 'var(--font-casual)',
              cursor: isAuthenticating ? 'not-allowed' : 'pointer',
              '--md-filled-button-container-color': 'var(--md-sys-color-primary)',
              '--md-filled-button-label-text-color': 'var(--md-sys-color-on-primary)'
            }}
          >
            <span slot="icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <GithubIcon size={20} color="currentColor" />
            </span>
            {isAuthenticating && activePersona === 'github'
              ? t('auth.authenticating')
              : t('auth.signInWithGithub')}
          </md-filled-button>

          {/* Elegant Divider */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: '1.75rem 0 1.25rem',
              gap: '0.75rem'
            }}
          >
            <div
              style={{
                flex: 1,
                height: '1px',
                backgroundColor: 'var(--md-sys-color-outline-variant)',
                opacity: 0.6
              }}
            />
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'var(--md-sys-color-on-surface-variant)',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <Sparkles size={12} style={{ color: 'var(--solarized-yellow)' }} />
              {t('auth.orDivider')}
            </span>
            <div
              style={{
                flex: 1,
                height: '1px',
                backgroundColor: 'var(--md-sys-color-outline-variant)',
                opacity: 0.6
              }}
            />
          </div>

          {/* Instant Dev Personas Panel */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}
          >
            {/* Admin Persona Button */}
            <button
              type="button"
              disabled={isAuthenticating}
              onClick={() => handlePersonaLogin('admin')}
              className="spring-tactile"
              aria-label={t('auth.loginAsAdmin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--md-shape-lg)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--caelestia-glass-border)',
                color: 'var(--md-sys-color-on-surface)',
                cursor: isAuthenticating ? 'not-allowed' : 'pointer',
                transition: 'all var(--md-sys-motion-duration-short3) var(--md-sys-motion-easing-standard)',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'rgba(181, 137, 0, 0.18)',
                    color: 'var(--solarized-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(181, 137, 0, 0.35)'
                  }}
                >
                  <Shield size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-casual)' }}>
                    {MOCK_ADMIN_PERSONA.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                    {MOCK_ADMIN_PERSONA.description}
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  padding: '0.2rem 0.5rem',
                  borderRadius: 'var(--md-shape-sm)',
                  backgroundColor: 'rgba(181, 137, 0, 0.2)',
                  color: 'var(--solarized-yellow)',
                  border: '1px solid rgba(181, 137, 0, 0.4)'
                }}
              >
                {t('auth.adminRoleBadge')}
              </span>
            </button>

            {/* Student Persona Button */}
            <button
              type="button"
              disabled={isAuthenticating}
              onClick={() => handlePersonaLogin('student')}
              className="spring-tactile"
              aria-label={t('auth.loginAsStudent')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--md-shape-lg)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--caelestia-glass-border)',
                color: 'var(--md-sys-color-on-surface)',
                cursor: isAuthenticating ? 'not-allowed' : 'pointer',
                transition: 'all var(--md-sys-motion-duration-short3) var(--md-sys-motion-easing-standard)',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'rgba(42, 161, 152, 0.18)',
                    color: 'var(--solarized-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(42, 161, 152, 0.35)'
                  }}
                >
                  <GraduationCap size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-casual)' }}>
                    {MOCK_STUDENT_PERSONA.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                    {MOCK_STUDENT_PERSONA.description}
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  padding: '0.2rem 0.5rem',
                  borderRadius: 'var(--md-shape-sm)',
                  backgroundColor: 'rgba(42, 161, 152, 0.2)',
                  color: 'var(--solarized-cyan)',
                  border: '1px solid rgba(42, 161, 152, 0.4)'
                }}
              >
                {t('auth.studentRoleBadge')}
              </span>
            </button>
          </div>
        </Card>
      </div>

      <Footer style={{ marginTop: '2.5rem' }} />
    </div>
  )
}
