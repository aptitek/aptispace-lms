import React from 'react'
import { I18nProvider } from './i18n/I18nContext'
import { ToastProvider } from './context/ToastContext'
import { BridgeProvider } from './context/BridgeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LoginPage } from './components/pages/LoginPage'
import { OnboardingPage } from './components/pages/OnboardingPage'
import { Skeleton } from './components/atoms/Skeleton'
import { ToastContainer } from './components/molecules/ToastContainer'
import { BridgeInspectorModal } from './components/organisms/BridgeInspectorModal'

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
      <ToastProvider>
        <BridgeProvider>
          <AuthProvider>
            <MainRouter />
            <ToastContainer />
            <BridgeInspectorModal />
          </AuthProvider>
        </BridgeProvider>
      </ToastProvider>
    </I18nProvider>
  )
}

