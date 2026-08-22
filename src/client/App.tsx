import React from 'react'
import { I18nProvider } from './i18n/I18nContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { BridgeProvider } from './context/BridgeContext'
import { LoginPage } from './components/pages/LoginPage'
import { OnboardingPage } from './components/pages/OnboardingPage'
import { Skeleton } from './components/atoms/Skeleton'

const MainRouter: React.FC = () => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="app-loading-container">
        <div className="app-loading-content">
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

  return <OnboardingPage key={user.id} />
}

export const App: React.FC = () => {
  return (
    <I18nProvider>
      <BridgeProvider>
        <AuthProvider>
          <MainRouter />
        </AuthProvider>
      </BridgeProvider>
    </I18nProvider>
  )
}
