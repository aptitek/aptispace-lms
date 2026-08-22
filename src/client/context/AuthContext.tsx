import React, { createContext, useContext, useState, useEffect } from 'react'
import type { User, ApiResponse } from '../../shared/types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  loginWithGithub: (username?: string, personaKey?: 'admin' | 'student') => Promise<User>
  loginWithPersona: (personaKey: 'admin' | 'student') => Promise<User>
  linkLegacyAccount: (email: string, legacyPass: string, githubUser: string) => Promise<User>
  updateUser: (partial: Partial<User>) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('aptispace_auth_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem('aptispace_auth_user')
      }
    }
    setIsLoading(false)
  }, [])

  const updateUser = (partial: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null
      const updated: User = {
        ...prev,
        ...partial,
        updatedAt: new Date().toISOString()
      }
      try {
        localStorage.setItem('aptispace_auth_user', JSON.stringify(updated))
      } catch {
        // storage disabled/quota
      }
      return updated
    })
  }

  const loginWithGithub = async (
    username: string = 'aptitek',
    personaKey?: 'admin' | 'student'
  ): Promise<User> => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/dev-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ githubUsername: username, personaKey })
      })

      const json = (await res.json()) as ApiResponse<{ user: User; token: string }>
      if (!json.success || !json.data) {
        throw new Error(json.error || 'Login failed')
      }

      const loggedUser = json.data.user
      setUser(loggedUser)
      localStorage.setItem('aptispace_auth_user', JSON.stringify(loggedUser))
      return loggedUser
    } finally {
      setIsLoading(false)
    }
  }

  const loginWithPersona = async (personaKey: 'admin' | 'student'): Promise<User> => {
    return loginWithGithub(personaKey === 'admin' ? 'aptitek' : 'elena-rostova', personaKey)
  }

  const linkLegacyAccount = async (
    email: string,
    legacyPass: string,
    githubUser: string
  ): Promise<User> => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/link-legacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          legacyPassword: legacyPass,
          githubUsername: githubUser
        })
      })

      const json = (await res.json()) as ApiResponse<{ user: User; message: string }>
      if (!json.success || !json.data) {
        throw new Error(json.error || 'Account migration failed')
      }

      const loggedUser = json.data.user
      setUser(loggedUser)
      localStorage.setItem('aptispace_auth_user', JSON.stringify(loggedUser))
      return loggedUser
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('aptispace_auth_user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithGithub,
        loginWithPersona,
        linkLegacyAccount,
        updateUser,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
