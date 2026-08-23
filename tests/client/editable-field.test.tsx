import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { EditableField } from '../../src/client/components/atoms/EditableField'
import { I18nProvider } from '../../src/client/i18n/I18nContext'

describe('EditableField Component Accessibility & Tab Order', () => {
  it('renders with tabIndex 0 and role="button" in display mode for keyboard accessibility', () => {
    const handleSave = vi.fn()
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <EditableField
          value="Alex"
          onSave={handleSave}
          label="First Name"
          placeholder="First name"
        />
      </I18nProvider>
    )

    // Must be focusable via Tab
    expect(html).toContain('tabindex="0"')
    expect(html).toContain('role="button"')
    expect(html).toContain('aria-label="First Name: Alex"')
    expect(html).toContain('title="Click or press Enter to edit First Name"')
    expect(html).toContain('Alex')
  })

  it('omits tabIndex and interactive role when readOnly is true', () => {
    const handleSave = vi.fn()
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <EditableField
          value="Alex"
          onSave={handleSave}
          label="First Name"
          readOnly={true}
        />
      </I18nProvider>
    )

    expect(html).not.toContain('tabindex="0"')
    expect(html).not.toContain('role="button"')
  })

  it('is a forwardRef component with EditableField displayName', () => {
    expect(EditableField.displayName).toBe('EditableField')
  })
})
