import { describe, it, expect, vi, beforeEach } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { AuthProvider, useAuth } from '../../src/client/context/AuthContext'

describe('AuthContext', () => {
  it('exposes loginWithPersona, loginWithGithub, updateUser, and logout in context value', () => {
    let capturedContext: ReturnType<typeof useAuth> | undefined

    const TestConsumer = () => {
      capturedContext = useAuth()
      return React.createElement('div', null, 'loaded')
    }

    renderToString(
      React.createElement(
        AuthProvider,
        null,
        React.createElement(TestConsumer)
      )
    )

    expect(capturedContext).toBeDefined()
    expect(typeof capturedContext?.loginWithPersona).toBe('function')
    expect(typeof capturedContext?.loginWithGithub).toBe('function')
    expect(typeof capturedContext?.logout).toBe('function')
    expect(typeof capturedContext?.updateUser).toBe('function')
  })
})
