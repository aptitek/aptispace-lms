import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { I18nProvider } from '../../src/client/i18n/I18nContext'
import { ToastProvider } from '../../src/client/context/ToastContext'
import { BridgeProvider } from '../../src/client/context/BridgeContext'
import { LanguageToggle } from '../../src/client/components/molecules/LanguageToggle'
import { ThemeToggle } from '../../src/client/components/molecules/ThemeToggle'
import { NanoPassportCard } from '../../src/client/components/molecules/NanoPassportCard'
import { SyncStatusBadge } from '../../src/client/components/atoms/SyncStatusBadge'
import { TopBar } from '../../src/client/components/organisms/TopBar'

describe('LanguageToggle Component', () => {
  it('renders SVG flag without textual EN/FR labels', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <LanguageToggle />
      </I18nProvider>
    )

    // Flag SVG clip path and path rendered
    expect(html).toContain('uk-circle')
    expect(html).toContain('title="Français (FR)"')
    // Ensure no raw unstyled "EN" text node in toggle body
    expect(html).not.toContain('<span>EN</span>')
  })

  it('renders French flag when initialLocale is fr', () => {
    const html = renderToString(
      <I18nProvider initialLocale="fr">
        <LanguageToggle />
      </I18nProvider>
    )

    expect(html).toContain('fr-circle')
    expect(html).toContain('title="English (UK)"')
  })
})

describe('ThemeToggle Component', () => {
  it('renders icon-only toggle without text labels', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <ThemeToggle />
      </I18nProvider>
    )

    // Contains svg icon and accessible tooltip
    expect(html).toContain('<svg')
    expect(html).toContain('title="')
  })
})

describe('SyncStatusBadge Component', () => {
  it('renders bridge status badge with consistent structure, tooltip title, and no text label', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <ToastProvider>
          <BridgeProvider>
            <SyncStatusBadge />
          </BridgeProvider>
        </ToastProvider>
      </I18nProvider>
    )

    expect(html).toContain('sync-badge-container')
    expect(html).toContain('spring-tactile')
    expect(html).toContain('sync-badge-indicator')
    expect(html).toContain('role="status"')
    expect(html).toContain('title="All changes synced')
    expect(html).toContain('aria-label="All changes synced')
    expect(html).not.toContain('sync-badge-text')
  })
})

describe('NanoPassportCard Component', () => {
  it('renders cadet name, avatar, and school badge in compact nano pill', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <NanoPassportCard
          firstName="Alex"
          familyName="DUPONT"
          avatarUrl="https://example.com/avatar.jpg"
          selectedSchools={[
            {
              id: 'sch-1',
              name: 'Space Academy',
              shortName: 'ASTRO',
              emailDomain: 'astro.edu',
              emailFormat: 'firstname.lastname',
              cohorts: []
            }
          ]}
        />
      </I18nProvider>
    )

    expect(html).toContain('Alex DUPONT')
    expect(html).toContain('ASTRO')
    expect(html).toContain('src="https://example.com/avatar.jpg"')
  })

  it('renders fallback badge when no schools are selected', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <NanoPassportCard
          firstName="Elena"
          familyName="ROSTOVA"
          avatarUrl="https://example.com/elena.jpg"
          selectedSchools={[]}
        />
      </I18nProvider>
    )

    expect(html).toContain('Elena ROSTOVA')
    expect(html).toContain('ACTIVE')
  })
})

describe('TopBar Organism', () => {
  it('renders brand logo, docked nano PlayingCard, and action toggles when docked', () => {
    const onExpand = vi.fn()
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <ToastProvider>
          <BridgeProvider>
            <TopBar
              isDocked={true}
              onExpandPassport={onExpand}
              passportData={{
                firstName: 'Alex',
                familyName: 'DUPONT',
                avatarUrl: 'https://example.com/avatar.jpg',
                selectedSchools: [],
                isFormComplete: true
              }}
              showSyncBadge={true}
            />
          </BridgeProvider>
        </ToastProvider>
      </I18nProvider>
    )

    expect(html).toContain('topbar-container')
    expect(html).toContain('Alex')
    expect(html).toContain('uk-circle')
    expect(html).toContain('sync-badge-container')
  })

  it('renders clean minimal top bar without docked card when undocked', () => {
    const html = renderToString(
      <I18nProvider initialLocale="en">
        <ToastProvider>
          <BridgeProvider>
            <TopBar
              isDocked={false}
              passportData={{
                firstName: 'Alex',
                familyName: 'DUPONT',
                avatarUrl: 'https://example.com/avatar.jpg',
                selectedSchools: [],
                isFormComplete: true
              }}
              showSyncBadge={false}
            />
          </BridgeProvider>
        </ToastProvider>
      </I18nProvider>
    )

    expect(html).toContain('topbar-container')
    expect(html).not.toContain('topbar-dock-slot')
  })
})


