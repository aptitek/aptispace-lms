import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { en, fr } from '../../src/client/i18n/translations'
import { I18nProvider, useI18n } from '../../src/client/i18n/I18nContext'

function extractKeys(obj: Record<string, any>, prefix = ''): string[] {
  let keys: string[] = []
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'object' && value !== null) {
      keys = keys.concat(extractKeys(value, fullKey))
    } else {
      keys.push(fullKey)
    }
  }
  return keys
}

describe('i18n Translation Integrity', () => {
  it('should have matching translation keys between English and French', () => {
    const enKeys = extractKeys(en).sort()
    const frKeys = extractKeys(fr).sort()

    expect(enKeys).toEqual(frKeys)
  })

  it('should not contain empty strings in English translations', () => {
    const checkNoEmpty = (obj: Record<string, any>, path = '') => {
      for (const [k, v] of Object.entries(obj)) {
        const fullPath = path ? `${path}.${k}` : k
        if (typeof v === 'object' && v !== null) {
          checkNoEmpty(v, fullPath)
        } else {
          expect(typeof v).toBe('string')
          expect((v as string).trim().length).toBeGreaterThan(0)
        }
      }
    }
    checkNoEmpty(en)
  })

  it('should not contain empty strings in French translations', () => {
    const checkNoEmpty = (obj: Record<string, any>, path = '') => {
      for (const [k, v] of Object.entries(obj)) {
        const fullPath = path ? `${path}.${k}` : k
        if (typeof v === 'object' && v !== null) {
          checkNoEmpty(v, fullPath)
        } else {
          expect(typeof v).toBe('string')
          expect((v as string).trim().length).toBeGreaterThan(0)
        }
      }
    }
    checkNoEmpty(fr)
  })
})

describe('i18n Parameter Interpolation', () => {
  const TestConsumer: React.FC<{
    testKey: any
    params?: any
    fallback?: string
  }> = ({ testKey, params, fallback }) => {
    const { t } = useI18n()
    return React.createElement('div', null, t(testKey, params, fallback))
  }

  it('interpolates numeric and string parameters in English', () => {
    const html = renderToString(
      React.createElement(
        I18nProvider,
        { initialLocale: 'en' },
        React.createElement(TestConsumer, {
          testKey: 'bridge.pendingMutations',
          params: { count: 3 }
        })
      )
    )

    expect(html).toContain('3 pending changes')
    expect(html).not.toContain('{count}')
  })

  it('interpolates parameters in French', () => {
    const html = renderToString(
      React.createElement(
        I18nProvider,
        { initialLocale: 'fr' },
        React.createElement(TestConsumer, {
          testKey: 'bridge.pendingMutations',
          params: { count: 5 }
        })
      )
    )

    expect(html).toContain('5 modifications en attente')
    expect(html).not.toContain('{count}')
  })

  it('interpolates school parameter in selectCohortsFor', () => {
    const html = renderToString(
      React.createElement(
        I18nProvider,
        { initialLocale: 'en' },
        React.createElement(TestConsumer, {
          testKey: 'schools.selectCohortsFor',
          params: { school: 'Space Academy' }
        })
      )
    )

    expect(html).toContain('Select Cohort(s) for Space Academy:')
    expect(html).not.toContain('{school}')
  })

  it('handles fallback string when no params are provided', () => {
    const html = renderToString(
      React.createElement(
        I18nProvider,
        { initialLocale: 'en' },
        React.createElement(TestConsumer, {
          testKey: 'non.existent.key',
          fallback: 'Custom Fallback'
        })
      )
    )

    expect(html).toContain('Custom Fallback')
  })
})

