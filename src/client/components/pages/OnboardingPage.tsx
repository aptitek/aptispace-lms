import React, { useState } from 'react'
import { PlayingCard } from '../atoms/PlayingCard'
import { EditableField } from '../atoms/EditableField'
import { EditableAvatar } from '../atoms/EditableAvatar'
import { SchoolCohortPill, type SchoolData } from '../molecules/SchoolCohortPill'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../i18n/I18nContext'
import { triggerConfettiCelebration } from '../../utils/confetti'
import { LogOut, Check, User, Shield, Mail, ArrowUpCircle } from 'lucide-react'

// Helper to sanitize name into email slug (strip accents, spaces, special chars)
const slugify = (text: string): string => {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export const OnboardingPage: React.FC = () => {
  const { user, logout } = useAuth()
  const { t } = useI18n()

  // User Profile Form State
  const initialFirstName = user?.name ? user.name.split(' ')[0] : 'Alex'
  const initialFamilyName = user?.name && user.name.split(' ').length > 1 ? user.name.split(' ')[1].toUpperCase() : 'DUPONT'
  const defaultAvatar = `https://github.com/${user?.githubId || 'aptitek'}.png`

  const [avatarUrl, setAvatarUrl] = useState(defaultAvatar)
  const [firstName, setFirstName] = useState(initialFirstName)
  const [familyName, setFamilyName] = useState(initialFamilyName.toUpperCase())

  // Multiple Schools & Cohorts State (Empty by default)
  const [selectedSchools, setSelectedSchools] = useState<SchoolData[]>([])
  const [selectedCohorts, setSelectedCohorts] = useState<Record<string, string[]>>({})

  // Store customized email username per school ID (one email per school)
  const [schoolEmails, setSchoolEmails] = useState<Record<string, string>>({})
  const [isCompleted, setIsCompleted] = useState(false)

  // Compute default email username for a given school based on its formatting rule
  const computeDefaultEmailUser = (school: SchoolData): string => {
    const f = slugify(firstName) || 'cadet'
    const l = slugify(familyName) || 'user'

    switch (school.emailFormat) {
      case 'f.lastname':
        return `${f.charAt(0)}.${l}`
      case 'firstname_lastname':
        return `${f}_${l}`
      case 'firstname.lastname':
      default:
        return `${f}.${l}`
    }
  }

  // Auto-format Family Name to ALL CAPS
  const handleFamilyNameChange = (val: string) => {
    setFamilyName(val.toUpperCase())
  }

  const handleFirstNameChange = (val: string) => {
    setFirstName(val)
  }

  const handleToggleSchool = (school: SchoolData) => {
    setSelectedSchools((prev) => {
      const exists = prev.some((s) => s.id === school.id)
      if (exists) {
        // Remove school
        return prev.filter((s) => s.id !== school.id)
      } else {
        // Add school
        return [...prev, school]
      }
    })
  }

  const handleRemoveSchool = (schoolId: string) => {
    setSelectedSchools((prev) => prev.filter((s) => s.id !== schoolId))
  }

  const handleToggleCohort = (schoolId: string, cohortId: string) => {
    setSelectedCohorts((prev) => {
      const current = prev[schoolId] || []
      const updated = current.includes(cohortId)
        ? current.filter((id) => id !== cohortId)
        : [...current, cohortId]
      return { ...prev, [schoolId]: updated }
    })
  }

  const handleSaveEmailUsername = (schoolId: string, newUsername: string) => {
    setSchoolEmails((prev) => ({
      ...prev,
      [schoolId]: slugify(newUsername)
    }))
  }

  const handleCompleteOnboarding = () => {
    triggerConfettiCelebration()
    setIsCompleted(true)
  }

  // Populated Front Face for Onboarding Cadet ID Card
  const onboardingCardFront = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%',
        gap: '1.15rem',
        justifyContent: 'space-between',
        paddingBottom: '0.5rem'
      }}
    >
      {/* Top Header: Cadet ID Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          paddingBottom: '0.6rem',
          borderBottom: '1px solid rgba(42, 161, 152, 0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.2rem 0.65rem',
              borderRadius: 'var(--md-shape-full)',
              backgroundColor: 'rgba(42, 161, 152, 0.15)',
              border: '1px solid var(--solarized-cyan)',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--solarized-cyan)',
              letterSpacing: '0.05em'
            }}
          >
            <Shield size={13} />
            <span>CADET PASSPORT</span>
          </span>
        </div>

        <span
          style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-casual)',
            fontWeight: 700,
            color: selectedSchools.length > 0 ? 'var(--solarized-cyan)' : 'var(--solarized-yellow)',
            letterSpacing: '0.04em'
          }}
        >
          {selectedSchools.length > 0
            ? selectedSchools.map((s) => s.shortName).join(' • ')
            : 'SPACE ACADEMY'}
        </span>
      </div>

      {/* Primary Identity Section: Editable Avatar + First Name + Family Name (ALL CAPS) */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {/* Editable Avatar Atom */}
        <EditableAvatar
          src={avatarUrl}
          onSave={(newUrl) => setAvatarUrl(newUrl)}
          size={82}
          alt={`${firstName} ${familyName}`}
        />

        {/* First Name & Family Name Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {/* First Name Field */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.15rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--md-shape-md)',
              backgroundColor: 'rgba(0, 43, 54, 0.4)',
              border: '1px solid rgba(42, 161, 152, 0.2)'
            }}
          >
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--md-sys-color-on-surface-variant)'
              }}
            >
              First Name
            </span>
            <EditableField
              value={firstName}
              onSave={handleFirstNameChange}
              placeholder="First name"
              variant="title"
              color="var(--md-sys-color-on-surface)"
            />
          </div>

          {/* Family Name Field (Formatted in ALL CAPS) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.15rem',
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--md-shape-md)',
              backgroundColor: 'rgba(0, 43, 54, 0.4)',
              border: '1px solid rgba(42, 161, 152, 0.2)'
            }}
          >
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--md-sys-color-on-surface-variant)'
              }}
            >
              Family Name (CAPS)
            </span>
            <EditableField
              value={familyName}
              onSave={handleFamilyNameChange}
              placeholder="FAMILY NAME"
              variant="title"
              color="var(--solarized-green)"
            />
          </div>
        </div>
      </div>

      {/* Middle Section: Multi-School > Cohort(s) Pills + Per-School Emails */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Dynamic Multi-School & Cohort Pills */}
        <div>
          <span
            style={{
              display: 'block',
              fontSize: '0.68rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--solarized-cyan)',
              marginBottom: '0.35rem'
            }}
          >
            Affiliation &amp; Cohorts (Multiple Schools)
          </span>
          <SchoolCohortPill
            selectedSchools={selectedSchools}
            selectedCohorts={selectedCohorts}
            onToggleSchool={handleToggleSchool}
            onToggleCohort={handleToggleCohort}
            onRemoveSchool={handleRemoveSchool}
          />
        </div>

        {/* Institutional Emails: One Email Per Selected School */}
        {selectedSchools.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {selectedSchools.map((school) => {
              const username =
                schoolEmails[school.id] !== undefined
                  ? schoolEmails[school.id]
                  : computeDefaultEmailUser(school)

              return (
                <div
                  key={school.id}
                  className="m3-fade-through"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    padding: '0.55rem 0.85rem',
                    borderRadius: 'var(--md-shape-md)',
                    backgroundColor: 'rgba(7, 54, 66, 0.55)',
                    border: '1px solid var(--solarized-cyan)',
                    boxShadow: '0 0 12px rgba(42, 161, 152, 0.15)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Mail size={12} color="var(--solarized-cyan)" />
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          color: 'var(--solarized-cyan)'
                        }}
                      >
                        {school.shortName} Email
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: '0.625rem',
                        color: 'var(--md-sys-color-on-surface-variant)'
                      }}
                    >
                      Click to edit
                    </span>
                  </div>

                  {/* Email Field with Fixed Suffix */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      backgroundColor: 'rgba(0, 20, 26, 0.4)',
                      padding: '0.35rem 0.6rem',
                      borderRadius: 'var(--md-shape-sm)',
                      border: '1px solid rgba(42, 161, 152, 0.25)',
                      overflow: 'hidden'
                    }}
                  >
                    <EditableField
                      value={username}
                      onSave={(val) => handleSaveEmailUsername(school.id, val)}
                      placeholder="username"
                      variant="subtitle"
                      color="var(--md-sys-color-on-surface)"
                      style={{ flexShrink: 1, minWidth: '80px' }}
                    />

                    {/* Fixed School Domain Suffix */}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: 'var(--solarized-blue)',
                        userSelect: 'none',
                        paddingLeft: '0.2rem'
                      }}
                    >
                      @{school.emailDomain}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Subtle Empty-State Prompt before School Selection */
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.55rem 0.85rem',
              borderRadius: 'var(--md-shape-md)',
              backgroundColor: 'rgba(0, 43, 54, 0.25)',
              border: '1px dashed rgba(42, 161, 152, 0.25)',
              color: 'var(--md-sys-color-on-surface-variant)',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-casual)'
            }}
          >
            <ArrowUpCircle size={14} color="var(--solarized-cyan)" style={{ opacity: 0.8, flexShrink: 0 }} />
            <span>Select school(s) above to configure institutional email(s)</span>
          </div>
        )}
      </div>

      {/* Footer Confirm Action */}
      <div
        style={{
          marginTop: 'auto',
          paddingTop: '0.65rem',
          borderTop: '1px solid rgba(42, 161, 152, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <User size={14} color="var(--solarized-cyan)" />
          <span style={{ fontSize: '0.825rem', color: 'var(--md-sys-color-on-surface-variant)', fontFamily: 'var(--font-casual)' }}>
            @{user?.githubId || 'aptitek'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCompleteOnboarding}
          className="spring-tactile"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.55rem 1.15rem',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: isCompleted ? 'var(--solarized-green)' : 'var(--md-sys-color-primary)',
            color: '#002b36',
            border: 'none',
            fontWeight: 800,
            fontSize: '0.875rem',
            fontFamily: 'var(--font-casual)',
            cursor: 'pointer',
            boxShadow: isCompleted ? '0 0 18px rgba(133, 153, 0, 0.5)' : '0 0 14px rgba(42, 161, 152, 0.4)',
            transition: 'background-color 0.25s ease, box-shadow 0.25s ease'
          }}
        >
          <Check size={16} strokeWidth={2.5} />
          <span>{isCompleted ? 'Passport Initialized!' : 'Confirm Cadet ID'}</span>
        </button>
      </div>
    </div>
  )

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--md-sys-color-surface)',
        backgroundImage: `
          radial-gradient(circle at 15% 15%, var(--activity-atom-bg) 0%, transparent 40%),
          radial-gradient(circle at 85% 85%, var(--activity-lab-bg) 0%, transparent 40%)
        `,
        backgroundAttachment: 'fixed',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      {/* 3D Hyperspace Warp / Stellar Background */}
      <AntigravityBackground particleCount={75} speed={1.1} />

      {/* Top Header / Brand Logo & Controls */}
      <header
        style={{
          position: 'sticky',
          top: '1rem',
          zIndex: 50,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand Logo & Stylized AptiSpace Text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/favicon.svg"
            alt="AptiSpace"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              filter: 'drop-shadow(0 0 12px rgba(42, 161, 152, 0.4))'
            }}
          />
          <div style={{ display: 'flex', alignItems: 'baseline', userSelect: 'none' }}>
            <span
              style={{
                fontFamily: 'var(--font-milkshake)',
                fontSize: '1.75rem',
                color: 'var(--solarized-green)',
                textShadow: '0 0 14px rgba(133, 153, 0, 0.5)',
                display: 'inline-block'
              }}
            >
              Apti
            </span>
            <span
              style={{
                fontFamily: 'var(--font-casual)',
                fontVariationSettings: "'CASL' 0, 'CRSV' 0, 'MONO' 0, 'wght' 900",
                fontWeight: 900,
                fontSize: '1.5rem',
                color: 'var(--solarized-magenta)',
                textShadow: '0 0 14px rgba(211, 54, 130, 0.5)',
                letterSpacing: '-0.02em',
                marginLeft: '0.15rem',
                display: 'inline-block'
              }}
            >
              Space
            </span>
          </div>
        </div>

        {/* Top Controls: Language, Theme, and Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <LanguageToggle />
          <ThemeToggle />

          {user && (
            <button
              type="button"
              onClick={logout}
              title={t('auth.signOut')}
              aria-label={t('auth.signOut')}
              className="spring-tactile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--md-shape-full)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--md-sys-color-outline-variant)',
                color: 'var(--md-sys-color-on-surface-variant)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-casual)'
              }}
            >
              <LogOut size={14} />
              <span>{t('auth.signOut')}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Canvas: Onboarding Cadet Passport Card */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1rem',
          position: 'relative',
          zIndex: 10
        }}
      >
        <PlayingCard size="full" front={onboardingCardFront} />
      </main>

      {/* Footer: Made by aptitek.io • Copyright 2026 */}
      <footer
        style={{
          padding: '2rem 1rem',
          textAlign: 'center',
          color: 'var(--md-sys-color-on-surface-variant)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 10
        }}
      >
        <a
          href="https://aptitek.io"
          target="_blank"
          rel="noopener noreferrer"
          className="spring-tactile"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--md-sys-color-on-surface-variant)',
            textDecoration: 'none',
            padding: '0.4rem 0.85rem',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}
        >
          <span>{t('footer.madeBy')}</span>
          <img
            src="/aptitek-logo.svg"
            alt="aptitek.io"
            style={{
              height: '17px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }}
          />
        </a>
        <span className="m3-mono" style={{ opacity: 0.8 }}>
          {t('footer.copyright')}
        </span>
      </footer>
    </div>
  )
}
