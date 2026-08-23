import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { EditableAvatar } from '../../src/client/components/atoms/EditableAvatar'
import { I18nProvider } from '../../src/client/i18n/I18nContext'

describe('EditableAvatar Component', () => {
  it('renders initial avatar image with alt text and custom size', () => {
    const handleSave = vi.fn()
    const html = renderToString(
      React.createElement(
        I18nProvider,
        null,
        React.createElement(EditableAvatar, {
          src: 'https://example.com/test-cadet.png',
          onSave: handleSave,
          size: 96,
          alt: 'Test Cadet'
        })
      )
    )

    expect(html).toContain('src="https://example.com/test-cadet.png"')
    expect(html).toContain('alt="Test Cadet"')
    expect(html).toContain('width:96px')
    expect(html).toContain('height:96px')
  })

  it('renders default alt text when none is explicitly provided', () => {
    const handleSave = vi.fn()
    const html = renderToString(
      React.createElement(
        I18nProvider,
        null,
        React.createElement(EditableAvatar, {
          src: 'https://example.com/avatar.png',
          onSave: handleSave
        })
      )
    )

    expect(html).toContain('alt="Cadet Avatar"')
  })

  it('renders with keyboard accessibility attributes (tabIndex 0, role="button", aria-label)', () => {
    const handleSave = vi.fn()
    const html = renderToString(
      React.createElement(
        I18nProvider,
        null,
        React.createElement(EditableAvatar, {
          src: 'https://example.com/avatar.png',
          onSave: handleSave
        })
      )
    )

    expect(html).toContain('tabindex="0"')
    expect(html).toContain('role="button"')
    expect(html).toContain('aria-label="Click to change profile picture"')
  })
})
