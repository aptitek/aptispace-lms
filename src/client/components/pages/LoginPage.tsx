import React, { useState } from 'react'
import { Card } from '../atoms/Card'
import { Ribbon } from '../atoms/Ribbon'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../i18n/I18nContext'
import { AlertCircle } from 'lucide-react'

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
  const { loginWithGithub } = useAuth()
  const { t } = useI18n()
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleLogin = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault()
    if (isAuthenticating) return

    setErrorMsg(null)
    setIsAuthenticating(true)
    try {
      await loginWithGithub('aptitek')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('auth.loginFailed'))
      setIsAuthenticating(false)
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
      <div style={{ maxWidth: '440px', width: '100%', position: 'relative' }}>
        <Card
          variant="acrylic"
          className="m3-container-transform"
          style={{
            padding: '3rem 2.25rem',
            textAlign: 'center',
            border: '1px solid var(--caelestia-glass-border)',
            boxShadow: 'var(--caelestia-shadow), var(--caelestia-glow)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Pink Alpha Ribbon in Corner */}
          <Ribbon text="ALPHA" variant="pink" position="top-right" />

          {/* AptiSpace Brand Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img
              src="/aptispace-logo.svg"
              alt="AptiSpace Logo"
              style={{
                height: '68px',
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
              marginBottom: '2.25rem'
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

          {/* Direct MD3 Filled Button */}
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
            {isAuthenticating ? t('auth.authenticating') : t('auth.signInWithGithub')}
          </md-filled-button>
        </Card>
      </div>

      {/* Made by aptitek.io • Copyright 2026 */}
      <footer
        style={{
          marginTop: '2.5rem',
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
        <span className="m3-mono" style={{ opacity: 0.8 }}>
          {t('footer.copyright')}
        </span>
      </footer>
    </div>
  )
}
