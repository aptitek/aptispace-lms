import React, { createContext, useContext, useState, useEffect } from 'react'
import { en, fr, type Locale, type TranslationSchema } from './translations'

type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`
}[keyof ObjectType & (string | number)]

export type TranslationKey = NestedKeyOf<TranslationSchema>

export type TranslationParams = Record<string, string | number | boolean | undefined | null>

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey, paramsOrFallback?: TranslationParams | string, fallback?: string) => string
  toggleLocale: () => void
}

const dictionaries: Record<Locale, TranslationSchema> = { en, fr }

function guessUserLanguage(): Locale {
  if (typeof window === 'undefined') return 'en'

  const saved = localStorage.getItem('aptispace_locale') as Locale | null
  if (saved && (saved === 'fr' || saved === 'en')) {
    return saved
  }

  // Guess from browser navigator
  const browserLanguages = navigator.languages || [navigator.language || '']
  for (const lang of browserLanguages) {
    if (lang.toLowerCase().startsWith('fr')) {
      return 'fr'
    }
  }

  return 'en'
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export interface I18nProviderProps {
  children: React.ReactNode
  initialLocale?: Locale
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children, initialLocale }) => {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale || guessUserLanguage())

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('aptispace_locale', newLocale)
    document.documentElement.lang = newLocale
  }

  const toggleLocale = () => {
    setLocale(locale === 'fr' ? 'en' : 'fr')
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const t = (
    key: TranslationKey,
    paramsOrFallback?: TranslationParams | string,
    fallback?: string
  ): string => {
    const params =
      typeof paramsOrFallback === 'object' && paramsOrFallback !== null
        ? paramsOrFallback
        : undefined
    const explicitFallback =
      typeof paramsOrFallback === 'string' ? paramsOrFallback : fallback

    const dict = dictionaries[locale] || en
    const parts = (key as string).split('.')
    let current: unknown = dict

    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = (current as Record<string, unknown>)[part]
      } else {
        // Fallback to English dictionary if missing in current locale
        let fallbackVal: unknown = en
        for (const fbPart of parts) {
          if (fallbackVal && typeof fallbackVal === 'object' && fbPart in fallbackVal) {
            fallbackVal = (fallbackVal as Record<string, unknown>)[fbPart]
          } else {
            fallbackVal = undefined
            break
          }
        }
        current = typeof fallbackVal === 'string' ? fallbackVal : explicitFallback || key
        break
      }
    }

    let result = typeof current === 'string' ? current : explicitFallback || key

    if (params && typeof result === 'string') {
      for (const [pKey, pVal] of Object.entries(params)) {
        if (pVal !== undefined && pVal !== null) {
          result = result.replaceAll(`{${pKey}}`, String(pVal))
        }
      }
    }

    return result
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
