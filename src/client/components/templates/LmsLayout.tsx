import React from 'react'
import { FloatingNavbar } from '../organisms/FloatingNavbar'

export interface LmsLayoutProps {
  children: React.ReactNode
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export const LmsLayout: React.FC<LmsLayoutProps> = ({
  children,
  activeTab = 'activities',
  onTabChange
}) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--md-sys-color-surface)',
        backgroundImage: `
          radial-gradient(circle at 15% 15%, var(--activity-atom-bg) 0%, transparent 40%),
          radial-gradient(circle at 85% 85%, var(--activity-lab-bg) 0%, transparent 40%)
        `,
        backgroundAttachment: 'fixed',
        paddingBottom: '4rem'
      }}
    >
      <FloatingNavbar activeTab={activeTab} onTabChange={onTabChange} />

      <main
        style={{
          flex: 1,
          maxWidth: '1200px',
          width: '100%',
          margin: '2rem auto 0',
          padding: '0 1.25rem'
        }}
      >
        {children}
      </main>

      <footer
        style={{
          marginTop: '4rem',
          textAlign: 'center',
          color: 'var(--md-sys-color-on-surface-variant)',
          fontSize: '0.8125rem'
        }}
      >
        <p className="m3-mono">
          AptiSpace LMS • M3 Expressive + Solarized + Recursive Design System
        </p>
      </footer>
    </div>
  )
}
