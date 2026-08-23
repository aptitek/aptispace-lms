import React, { useState } from 'react'
import { PlayingCard } from '../atoms/PlayingCard'
import { EditableField } from '../atoms/EditableField'
import { EditableAvatar } from '../atoms/EditableAvatar'
import { SchoolCohortPill, type SchoolData } from '../molecules/SchoolCohortPill'
import { AntigravityBackground } from '../atoms/AntigravityBackground'
import { TopBar } from '../organisms/TopBar'
import { Footer } from '../molecules/Footer'
import { useAuth } from '../../context/AuthContext'
import { useBridgeMutation, useBridgeQuery } from '../../context/BridgeContext'
import type { BridgeUserProfileDto } from '../../../shared'
import { useI18n } from '../../i18n/I18nContext'
import { triggerConfettiCelebration } from '../../utils/confetti'
import { LogOut, Check, User, Shield, Mail, ArrowUpCircle, ArrowRight, Minimize2, Sparkles, Maximize2 } from 'lucide-react'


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

  // Field Handles for smooth keyboard Tab transitions
  const firstNameRef = React.useRef<import('../atoms/EditableField').EditableFieldHandle>(null)
  const familyNameRef = React.useRef<import('../atoms/EditableField').EditableFieldHandle>(null)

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
  const [isCompleted, setIsCompleted] = useState(savedLocal?.isCompleted || false)
  const [isDocked, setIsDocked] = useState<boolean>(savedLocal?.isDocked || false)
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
        isDocked,
        isCompleted,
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
      {/* Top Header: Cadet ID Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 'var(--space-2)',
          paddingBottom: 'var(--space-2)',
          borderBottom: '1px solid var(--md-sys-color-outline-variant)'
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: 'var(--space-1) var(--space-2)',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: 'var(--activity-atom-bg)',
            border: '1px solid var(--solarized-cyan)',
            fontSize: '0.75rem',
            fontWeight: 800,
            color: 'var(--solarized-cyan)',
            letterSpacing: '0.05em'
          }}
        >
          <Shield size={12} />
          <span>{t('onboarding.cadetPassport')}</span>
        </span>
      </div>

      {/* Primary Identity Section: Editable Avatar + First Name + Family Name (ALL CAPS) */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
        {/* Editable Avatar Atom */}
        <EditableAvatar
          src={avatarUrl}
          onSave={handleAvatarChange}
          size={80}
          alt={`${firstName} ${familyName}`}
        />

        {/* First Name & Family Name Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
          {/* First Name Field */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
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
                color: 'var(--solarized-cyan)'
              }}
            >
              {t('onboarding.firstName')}
            </span>
            <EditableField
              ref={firstNameRef}
              value={firstName}
              onSave={handleFirstNameChange}
              label={t('onboarding.firstName')}
              placeholder={t('onboarding.firstNamePlaceholder')}
              variant="title"
              color="var(--solarized-cyan)"
              onTabForward={() => {
                familyNameRef.current?.startEditing()
              }}
            />
          </div>

          {/* Family Name Field (Formatted in ALL CAPS) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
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
                color: 'var(--solarized-green)'
              }}
            >
              {t('onboarding.familyName')}
            </span>
            <EditableField
              ref={familyNameRef}
              value={familyName}
              onSave={handleFamilyNameChange}
              label={t('onboarding.familyName')}
              placeholder={t('onboarding.familyNamePlaceholder')}
              variant="title"
              color="var(--solarized-green)"
              onTabBackward={() => {
                firstNameRef.current?.startEditing()
              }}
            />
          </div>
        </div>
      </div>

      {/* Middle Section: Multi-School > Cohort(s) Pills + Per-School Emails */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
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
              marginBottom: 'var(--space-1)'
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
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
                    gap: 'var(--space-1)',
                    padding: 'var(--space-2) var(--space-3)',
                    borderRadius: 'var(--md-shape-md)',
                    backgroundColor: 'var(--md-sys-color-surface-container-low)',
                    border: '1px solid var(--md-sys-color-outline-variant)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                      <Mail size={12} color="var(--solarized-cyan)" />
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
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
                      gap: 'var(--space-1)',
                      backgroundColor: 'transparent',
                      overflow: 'hidden'
                    }}
                  >
                    <EditableField
                      value={username}
                      onSave={(val) => handleSaveEmailUsername(school.id, val)}
                      label={t('onboarding.usernamePlaceholder')}
                      placeholder={t('onboarding.usernamePlaceholder')}
                      variant="mono"
                      color="var(--solarized-blue)"
                      style={{ flexShrink: 1, minWidth: '80px' }}
                    />

                    {/* Fixed School Domain Suffix */}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontVariationSettings: 'var(--font-style-mono)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: 'var(--solarized-blue)',
                        userSelect: 'none',
                        paddingLeft: 'var(--space-1)'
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
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-3)',
              borderRadius: 'var(--md-shape-md)',
              backgroundColor: 'var(--md-sys-color-surface-container-low)',
              border: '1px dashed var(--md-sys-color-outline-variant)',
              color: 'var(--solarized-cyan)',
              opacity: 0.85,
              fontSize: '0.75rem',
              fontFamily: 'var(--font-casual)'
            }}
          >
            <ArrowUpCircle size={16} color="var(--solarized-cyan)" style={{ flexShrink: 0 }} />
            <span>{t('onboarding.emptySchoolPrompt')}</span>
          </div>
        )}
      </div>

      {/* Footer Info: User ID + Disconnect Button */}
      <div
        style={{
          marginTop: 'auto',
          paddingTop: 'var(--space-2)',
          borderTop: '1px solid var(--md-sys-color-outline-variant)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-3)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <User size={14} color="var(--solarized-cyan)" />
          <span style={{ fontSize: '0.825rem', color: 'var(--solarized-cyan)', fontWeight: 600, fontFamily: 'var(--font-casual)' }}>
            @{user?.githubId || 'aptitek'}
          </span>
        </div>

        {/* Disconnect Button (Moved from Top Bar to Bottom of Passport Card) */}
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
              gap: 'var(--space-1)',
              padding: 'var(--space-1) var(--space-2)',
              borderRadius: 'var(--md-shape-full)',
              backgroundColor: 'rgba(220, 50, 47, 0.12)',
              border: '1px solid rgba(220, 50, 47, 0.35)',
              color: 'var(--solarized-red)',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 700,
              fontFamily: 'var(--font-casual)'
            }}
          >
            <LogOut size={12} />
            <span>{t('auth.disconnect')}</span>
          </button>
        )}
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

      {/* Streamlined & Responsive Top Bar Organism */}
      <TopBar
        isDocked={isDocked}
        onExpandPassport={() => setIsDocked(false)}
        passportData={{
          firstName,
          familyName,
          avatarUrl,
          selectedSchools,
          isFormComplete
        }}
      />

      {/* Main Canvas: Full PlayingCard Centered + Next Action Button */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--space-8) var(--space-4)',
          position: 'relative',
          zIndex: 10
        }}
      >
        {!isDocked && (
          <div
            className="m3-container-transform"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--space-8)',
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
                gap: 'var(--space-2)',
                width: '72px',
                opacity: isFormComplete ? 1 : 0,
                pointerEvents: isFormComplete ? 'auto' : 'none',
                transform: isFormComplete ? 'scale(1) translateX(0)' : 'scale(0.85) translateX(-16px)',
                transition: 'all var(--md-duration-medium) var(--md-sys-motion-easing-standard)'
              }}
            >
              <button
                type="button"
                onClick={handleCompleteOnboarding}
                className="spring-tactile"
                title={t('onboarding.completeButtonTitle')}
                aria-label={t('onboarding.nextStepAria')}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: 'var(--md-shape-full)',
                  backgroundColor: isCompleted ? 'var(--solarized-green)' : 'var(--solarized-cyan)',
                  color: 'var(--md-sys-color-surface-container-lowest)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: isCompleted
                    ? '0 0 32px rgba(133, 153, 0, 0.75), 0 8px 24px rgba(0, 20, 26, 0.3)'
                    : '0 0 32px rgba(42, 161, 152, 0.7), 0 8px 24px rgba(0, 20, 26, 0.3)'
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
                  textShadow: '0 2px 10px rgba(0, 20, 26, 0.4)',
                  userSelect: 'none'
                }}
              >
                {isCompleted ? t('onboarding.ready') : t('onboarding.next')}
              </span>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}


