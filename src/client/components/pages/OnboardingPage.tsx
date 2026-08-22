import React, { useState } from 'react'
import { PlayingCard } from '../atoms/PlayingCard'
import { EditableField } from '../atoms/EditableField'
import { EditableAvatar } from '../atoms/EditableAvatar'
import { BrandLogo } from '../atoms/BrandLogo'
import { SyncStatusBadge } from '../atoms/SyncStatusBadge'
import { SchoolCohortPill, type SchoolData } from '../molecules/SchoolCohortPill'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { LanguageToggle } from '../molecules/LanguageToggle'
import { ThemeToggle } from '../molecules/ThemeToggle'
import { Footer } from '../molecules/Footer'
import { useAuth } from '../../context/AuthContext'
import { useBridgeMutation, useBridgeQuery } from '../../context/BridgeContext'
import type { BridgeUserProfileDto } from '../../../shared'
import { useI18n } from '../../i18n/I18nContext'
import { triggerConfettiCelebration } from '../../utils/confetti'
import { LogOut, Check, User, Shield, Mail, ArrowUpCircle, ArrowRight } from 'lucide-react'

// Helper to sanitize name into email slug (strip accents, spaces, special chars)
const slugify = (text: string): string => {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export const OnboardingPage: React.FC = () => {
  const { user, logout, updateUser } = useAuth()
  const { t } = useI18n()
  const { mutate } = useBridgeMutation('UPDATE_PROFILE')
  const storageKey = `aptispace_onboarding_state_${user?.id || 'usr-aptitek'}`

  // Load saved local state if present
  const getSavedLocalState = () => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) return JSON.parse(saved)
    } catch {
      // Storage unavailable
    }
    return null
  }

  const savedLocal = getSavedLocalState()

  const { data: persistedProfile } = useBridgeQuery<BridgeUserProfileDto>(
    `/api/bridge/profile?userId=${user?.id || 'usr-aptitek'}`
  )

  // User Profile Form State with instant local recovery
  const initialFirstName =
    savedLocal?.firstName ||
    (user?.name ? user.name.split(' ')[0] : 'Alex')

  const initialFamilyName =
    savedLocal?.familyName ||
    (user?.name && user.name.split(' ').length > 1
      ? user.name.split(' ').slice(1).join(' ').toUpperCase()
      : 'DUPONT')

  const defaultAvatar =
    user?.githubId === 'elena-rostova'
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
      : `https://avatars.githubusercontent.com/${user?.githubId || 'aptitek'}`

  const [avatarUrl, setAvatarUrl] = useState(savedLocal?.avatarUrl || defaultAvatar)
  const [firstName, setFirstName] = useState(initialFirstName)
  const [familyName, setFamilyName] = useState(initialFamilyName.toUpperCase())

  // Multiple Schools & Cohorts State
  const [selectedSchools, setSelectedSchools] = useState<SchoolData[]>(savedLocal?.selectedSchools || [])
  const [selectedCohorts, setSelectedCohorts] = useState<Record<string, string[]>>(savedLocal?.selectedCohorts || {})

  // Store customized email username per school ID (one email per school)
  const [schoolEmails, setSchoolEmails] = useState<Record<string, string>>(savedLocal?.schoolEmails || {})
  const [isCompleted, setIsCompleted] = useState(false)
  const hasHydratedRef = React.useRef(false)

  const saveLocalState = (patch: Record<string, unknown>) => {
    try {
      const current = getSavedLocalState() || {}
      const updated = {
        ...current,
        firstName,
        familyName,
        avatarUrl,
        selectedSchools,
        selectedCohorts,
        schoolEmails,
        ...patch,
        updatedAt: new Date().toISOString()
      }
      localStorage.setItem(storageKey, JSON.stringify(updated))
    } catch {
      // Ignore
    }
  }

  // Hydrate from persisted bridge profile on initial load if no local state
  React.useEffect(() => {
    if (persistedProfile && !hasHydratedRef.current) {
      hasHydratedRef.current = true
      if (!savedLocal) {
        if (persistedProfile.firstName) setFirstName(persistedProfile.firstName)
        if (persistedProfile.familyName) setFamilyName(persistedProfile.familyName)
        if (persistedProfile.avatarUrl) setAvatarUrl(persistedProfile.avatarUrl)
        if (persistedProfile.selectedSchools?.length) setSelectedSchools(persistedProfile.selectedSchools as SchoolData[])
        if (persistedProfile.selectedCohorts) setSelectedCohorts(persistedProfile.selectedCohorts)
        if (persistedProfile.schoolEmails) setSchoolEmails(persistedProfile.schoolEmails)
      }
    }
  }, [persistedProfile, savedLocal])

  // Sync profile changes to edge bridge with debounce
  const syncProfile = (updatedValues?: {
    fName?: string
    lName?: string
    avatar?: string
    schools?: SchoolData[]
    cohorts?: Record<string, string[]>
    emails?: Record<string, string>
  }, immediate = false) => {
    const f = updatedValues?.fName ?? firstName
    const l = updatedValues?.lName ?? familyName
    const av = updatedValues?.avatar ?? avatarUrl
    const sch = updatedValues?.schools ?? selectedSchools
    const coh = updatedValues?.cohorts ?? selectedCohorts
    const em = updatedValues?.emails ?? schoolEmails

    mutate(
      {
        userId: user?.id,
        firstName: f,
        familyName: l,
        avatarUrl: av,
        selectedSchools: sch,
        selectedCohorts: coh,
        schoolEmails: em,
        updatedAt: new Date().toISOString()
      },
      immediate
    )
  }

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

  // Check if all card fields are filled
  const isFormComplete =
    firstName.trim().length > 0 &&
    familyName.trim().length > 0 &&
    selectedSchools.length > 0 &&
    selectedSchools.every((s) => (selectedCohorts[s.id] || []).length > 0) &&
    selectedSchools.every((s) => (schoolEmails[s.id] || computeDefaultEmailUser(s)).trim().length > 0)

  // Auto-format Family Name to ALL CAPS
  const handleFamilyNameChange = (val: string) => {
    const upper = val.toUpperCase()
    setFamilyName(upper)
    saveLocalState({ familyName: upper })
    updateUser({ name: `${firstName} ${upper}`.trim() })
    syncProfile({ lName: upper })
  }

  const handleFirstNameChange = (val: string) => {
    setFirstName(val)
    saveLocalState({ firstName: val })
    updateUser({ name: `${val} ${familyName}`.trim() })
    syncProfile({ fName: val })
  }

  const handleAvatarChange = (url: string) => {
    setAvatarUrl(url)
    saveLocalState({ avatarUrl: url })
    syncProfile({ avatar: url })
  }

  const handleToggleSchool = (school: SchoolData) => {
    setSelectedSchools((prev) => {
      const exists = prev.some((s) => s.id === school.id)
      const next = exists ? prev.filter((s) => s.id !== school.id) : [...prev, school]
      saveLocalState({ selectedSchools: next })
      syncProfile({ schools: next })
      return next
    })
  }

  const handleRemoveSchool = (schoolId: string) => {
    setSelectedSchools((prev) => {
      const next = prev.filter((s) => s.id !== schoolId)
      saveLocalState({ selectedSchools: next })
      syncProfile({ schools: next })
      return next
    })
  }

  const handleToggleCohort = (schoolId: string, cohortId: string) => {
    setSelectedCohorts((prev) => {
      const current = prev[schoolId] || []
      const updated = current.includes(cohortId)
        ? current.filter((id) => id !== cohortId)
        : [...current, cohortId]
      const next = { ...prev, [schoolId]: updated }
      saveLocalState({ selectedCohorts: next })
      syncProfile({ cohorts: next })
      return next
    })
  }

  const handleSaveEmailUsername = (schoolId: string, newUsername: string) => {
    setSchoolEmails((prev) => {
      const next = {
        ...prev,
        [schoolId]: slugify(newUsername)
      }
      saveLocalState({ schoolEmails: next })
      syncProfile({ emails: next })
      return next
    })
  }

  const handleCompleteOnboarding = (e?: React.MouseEvent) => {
    if (e) {
      triggerConfettiCelebration(e)
    } else {
      triggerConfettiCelebration()
    }
    setIsCompleted(true)
    updateUser({ name: `${firstName} ${familyName}`.trim() })
    saveLocalState({ isCompleted: true })
    syncProfile(undefined, true)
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
      {/* Top Header: Cadet ID Header (Space Academy text removed) */}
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
            <span>{t('onboarding.cadetPassport')}</span>
          </span>
        </div>
      </div>

      {/* Primary Identity Section: Editable Avatar + First Name + Family Name (ALL CAPS) */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {/* Editable Avatar Atom */}
        <EditableAvatar
          src={avatarUrl}
          onSave={handleAvatarChange}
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
              backgroundColor: 'var(--md-sys-color-surface-container-low)',
              border: '1px solid var(--md-sys-color-outline-variant)'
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
              {t('onboarding.firstName')}
            </span>
            <EditableField
              value={firstName}
              onSave={handleFirstNameChange}
              label={t('onboarding.firstName')}
              placeholder={t('onboarding.firstNamePlaceholder')}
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
              backgroundColor: 'var(--md-sys-color-surface-container-low)',
              border: '1px solid var(--md-sys-color-outline-variant)'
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
              {t('onboarding.familyName')}
            </span>
            <EditableField
              value={familyName}
              onSave={handleFamilyNameChange}
              label={t('onboarding.familyName')}
              placeholder={t('onboarding.familyNamePlaceholder')}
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
            {t('onboarding.affiliationCohorts')}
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
                        {school.shortName} {t('onboarding.emailSuffix')}
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: '0.625rem',
                        color: 'var(--md-sys-color-on-surface-variant)'
                      }}
                    >
                      {t('onboarding.clickToEdit')}
                    </span>
                  </div>

                  {/* Email Field with Fixed Suffix */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                      padding: '0.35rem 0.6rem',
                      borderRadius: 'var(--md-shape-sm)',
                      border: '1px solid rgba(42, 161, 152, 0.25)',
                      overflow: 'hidden'
                    }}
                  >
                    <EditableField
                      value={username}
                      onSave={(val) => handleSaveEmailUsername(school.id, val)}
                      label={t('onboarding.usernamePlaceholder')}
                      placeholder={t('onboarding.usernamePlaceholder')}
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
            <span>{t('onboarding.emptySchoolPrompt')}</span>
          </div>
        )}
      </div>

      {/* Footer Info (Confirm button removed from inside card) */}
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

        <span
          style={{
            fontSize: '0.725rem',
            fontFamily: 'var(--font-casual)',
            fontWeight: 700,
            color: isFormComplete ? 'var(--solarized-green)' : 'var(--md-sys-color-on-surface-variant)',
            opacity: 0.9
          }}
        >
          {isFormComplete ? t('onboarding.passportComplete') : t('onboarding.fillAllFields')}
        </span>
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
          <BrandLogo size="md" />
        </div>

        {/* Top Controls: SyncStatusBadge, Language, Theme, and Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <SyncStatusBadge />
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

      {/* Main Canvas: PlayingCard Centered + Big Next Action Button on the Right */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1rem',
          position: 'relative',
          zIndex: 10
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            position: 'relative'
          }}
        >
          {/* Central Playing Card */}
          <PlayingCard size="full" front={onboardingCardFront} />

          {/* Big Next Button to the Right of the Card (Available once all fields are complete) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.6rem',
              width: '72px',
              opacity: isFormComplete ? 1 : 0,
              pointerEvents: isFormComplete ? 'auto' : 'none',
              transform: isFormComplete ? 'scale(1) translateX(0)' : 'scale(0.85) translateX(-15px)',
              transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <button
              type="button"
              onClick={handleCompleteOnboarding}
              className="spring-tactile"
              title={t('onboarding.completeButtonTitle')}
              aria-label={t('onboarding.nextStepAria')}
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                backgroundColor: isCompleted ? 'var(--solarized-green)' : 'var(--solarized-cyan)',
                color: 'var(--solarized-base03)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: isCompleted
                  ? '0 0 30px rgba(133, 153, 0, 0.75), 0 8px 24px rgba(0,0,0,0.5)'
                  : '0 0 30px rgba(42, 161, 152, 0.7), 0 8px 24px rgba(0,0,0,0.5)'
              }}
            >
              {isCompleted ? <Check size={32} strokeWidth={3} /> : <ArrowRight size={32} strokeWidth={3} />}
            </button>
            <span
              style={{
                fontFamily: 'var(--font-casual)',
                fontWeight: 800,
                fontSize: '0.85rem',
                color: isCompleted ? 'var(--solarized-green)' : 'var(--solarized-cyan)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
                userSelect: 'none'
              }}
            >
              {isCompleted ? t('onboarding.ready') : t('onboarding.next')}
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
