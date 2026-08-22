import { describe, it, expect } from 'vitest'
import { en, fr } from '../../src/client/i18n/translations'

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
