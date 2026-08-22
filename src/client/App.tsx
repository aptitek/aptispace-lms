import React from 'react'
import { I18nProvider } from './i18n/I18nContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LoginPage } from './components/pages/LoginPage'
import { ActivityHubPage } from './components/pages/ActivityHubPage'
import { Skeleton } from './components/atoms/Skeleton'

const MainRouter: React.FC = () => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--md-sys-color-surface)',
          padding: '2rem'
        }}
      >
        <div style={{ maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <Skeleton variant="circular" width="56px" height="56px" />
          <Skeleton variant="text" width="60%" height="24px" />
          <Skeleton variant="rectangular" height="120px" borderRadius="var(--md-shape-xl)" />
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginPage />
  }

  return <ActivityHubPage />
}

export const App: React.FC = () => {
  return (
    <I18nProvider>
      <AuthProvider>
        <MainRouter />
      </AuthProvider>
    </I18nProvider>
  )
}
