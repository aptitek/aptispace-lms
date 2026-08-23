import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Check, Building2, Plus, X } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'
import { useBridgeQuery } from '../../context/BridgeContext'

export interface SchoolData {
  id: string
  name: string
  shortName: string
  logoUrl?: string
  emailDomain: string
  emailFormat?: 'firstname.lastname' | 'f.lastname' | 'firstname_lastname'
  cohorts: { id: string; name: string }[]
}

export const AVAILABLE_SCHOOLS: SchoolData[] = [
  {
    id: 'sch-aptispace',
    name: 'AptiSpace Academy',
    shortName: 'AptiSpace',
    logoUrl: '/favicon.svg',
    emailDomain: 'aptispace.edu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-2026-a', name: 'Cohort 2026-A' },
      { id: 'coh-2026-b', name: 'Cohort 2026-B' },
      { id: 'coh-masters', name: 'Edge Architect Track' },
      { id: 'coh-research', name: 'Quantum Core Lab' }
    ]
  },
  {
    id: 'sch-epitech',
    name: 'Epitech Digital',
    shortName: 'Epitech',
    logoUrl: 'https://cdn.worldvectorlogo.com/logos/epitech.svg',
    emailDomain: 'epitech.eu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-promo-2026', name: 'Promo 2026' },
      { id: 'coh-promo-2027', name: 'Promo 2027' },
      { id: 'coh-msc', name: 'MSc Master' }
    ]
  },
  {
    id: 'sch-polytechnique',
    name: 'École Polytechnique',
    shortName: 'Polytechnique',
    emailDomain: 'polytechnique.edu',
    emailFormat: 'firstname.lastname',
    cohorts: [
      { id: 'coh-x2026', name: 'Promo X2026' },
      { id: 'coh-x2025', name: 'Promo X2025' },
      { id: 'coh-inf', name: 'Master Info' }
    ]
  }
]

export interface SchoolCohortPillProps {
  selectedSchools: SchoolData[]
  selectedCohorts: Record<string, string[]> // schoolId -> cohortIds[]
  onToggleSchool: (school: SchoolData) => void
  onToggleCohort: (schoolId: string, cohortId: string) => void
  onRemoveSchool: (schoolId: string) => void
  className?: string
  style?: React.CSSProperties
}

export const SchoolCohortPill: React.FC<SchoolCohortPillProps> = ({
  selectedSchools,
  selectedCohorts,
  onToggleSchool,
  onToggleCohort,
  onRemoveSchool,
  className = '',
  style
}) => {
  const { t } = useI18n()
  const { data: remoteSchools } = useBridgeQuery<SchoolData[]>('/api/bridge/schools')
  const schoolsList = remoteSchools && remoteSchools.length > 0 ? remoteSchools : AVAILABLE_SCHOOLS

  const [isOpen, setIsOpen] = useState(false)
  const [activeTabSchoolId, setActiveTabSchoolId] = useState<string | null>(null)

  // Auto-select first school for cohort viewing if available
  useEffect(() => {
    if (isOpen) {
      if (selectedSchools.length > 0 && (!activeTabSchoolId || !selectedSchools.some((s) => s.id === activeTabSchoolId))) {
        setActiveTabSchoolId(selectedSchools[0].id)
      }
    }
  }, [isOpen, selectedSchools])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Modal Dialog content rendered via createPortal so it is NEVER clipped by card overflow or 3D transform bounds
  const modalContent = isOpen && typeof document !== 'undefined' ? (
    createPortal(
      <div
        onClick={() => setIsOpen(false)}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'var(--caelestia-modal-backdrop)',
          backdropFilter: 'var(--caelestia-blur)',
          WebkitBackdropFilter: 'var(--caelestia-blur)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: 'var(--space-4)'
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="m3-container-transform"
          style={{
            width: '100%',
            maxWidth: '520px',
            maxHeight: '85vh',
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
            border: '1.5px solid var(--caelestia-glass-border)',
            borderRadius: 'var(--md-shape-xl)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--caelestia-shadow), var(--caelestia-glow)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-5)',
            overflowY: 'auto'
          }}
        >
          {/* Modal Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Building2 size={24} color="var(--solarized-cyan)" />
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-casual)',
                    fontWeight: 800,
                    fontSize: '1.25rem',
                    margin: 0,
                    color: 'var(--solarized-cyan)'
                  }}
                >
                  {t('schools.manageTitle')}
                </h3>
                <p
                  style={{
                    margin: 'var(--space-1) 0 0',
                    fontSize: '0.75rem',
                    color: 'var(--solarized-cyan)',
                    opacity: 0.85
                  }}
                >
                  {t('schools.manageDescription')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="spring-tactile"
              aria-label={t('common.close')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--md-sys-color-on-surface-variant)',
                cursor: 'pointer',
                padding: 'var(--space-1)',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* School Selection List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {schoolsList.map((school) => {
              const isSchoolSelected = selectedSchools.some((s) => s.id === school.id)
              const selectedCids = selectedCohorts[school.id] || []

              return (
                <div
                  key={school.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 'var(--md-shape-lg)',
                    backgroundColor: isSchoolSelected
                      ? 'var(--activity-atom-bg)'
                      : 'var(--md-sys-color-surface-container-high)',
                    border: isSchoolSelected
                      ? '1.5px solid var(--solarized-cyan)'
                      : '1px solid var(--md-sys-color-outline-variant)',
                    overflow: 'hidden',
                    transition: 'border-color var(--md-duration-short) ease, background-color var(--md-duration-short) ease'
                  }}
                >
                  {/* School Item Row */}
                  <div
                    onClick={() => onToggleSchool(school)}
                    className="spring-tactile"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 'var(--space-3) var(--space-4)',
                      cursor: 'pointer',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      {school.logoUrl ? (
                        <img
                          src={school.logoUrl}
                          alt={school.name}
                          referrerPolicy="no-referrer"
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '4px',
                            objectFit: 'contain'
                          }}
                        />
                      ) : (
                        <Building2 size={20} color="var(--solarized-cyan)" />
                      )}

                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-casual)',
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            color: 'var(--md-sys-color-on-surface)'
                          }}
                        >
                          {school.name}
                        </span>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--solarized-blue)',
                            fontFamily: 'var(--font-mono)'
                          }}
                        >
                          @{school.emailDomain}
                        </span>
                      </div>
                    </div>
                    {/* School Checkbox Pill */}
                    <div
                      style={{
                        padding: 'var(--space-1) var(--space-2)',
                        borderRadius: 'var(--md-shape-full)',
                        backgroundColor: isSchoolSelected
                          ? 'var(--solarized-cyan)'
                          : 'var(--md-sys-color-surface-container-highest)',
                        color: isSchoolSelected ? 'var(--md-sys-color-surface)' : 'var(--md-sys-color-on-surface-variant)',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-casual)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-1)'
                      }}
                    >
                      {isSchoolSelected ? (
                        <>
                          <Check size={12} strokeWidth={3} />
                          <span>{t('schools.enrolled')}</span>
                        </>
                      ) : (
                        <span>{t('schools.join')}</span>
                      )}
                    </div>
                  </div>

                  {/* Multi-Cohort Selector for this School */}
                  {isSchoolSelected && (
                    <div
                      className="m3-fade-through"
                      style={{
                        padding: 'var(--space-3) var(--space-4)',
                        backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                        borderTop: '1px solid var(--md-sys-color-outline-variant)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-2)'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                          color: 'var(--solarized-yellow)'
                        }}
                      >
                        {t('schools.selectCohortsFor').replace('{school}', school.shortName)}
                      </span>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                        {school.cohorts.map((cohort) => {
                          const isChecked = selectedCids.includes(cohort.id)

                          return (
                            <button
                              key={cohort.id}
                              type="button"
                              onClick={() => onToggleCohort(school.id, cohort.id)}
                              className="spring-tactile"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 'var(--space-1)',
                                padding: 'var(--space-1) var(--space-2)',
                                borderRadius: 'var(--md-shape-sm)',
                                backgroundColor: isChecked
                                  ? 'rgba(181, 137, 0, 0.25)'
                                  : 'var(--md-sys-color-surface-container-highest)',
                                border: isChecked
                                  ? '1.5px solid var(--solarized-yellow)'
                                  : '1px solid var(--md-sys-color-outline-variant)',
                                color: isChecked
                                  ? 'var(--solarized-yellow)'
                                  : 'var(--md-sys-color-on-surface)',
                                fontSize: '0.8rem',
                                fontFamily: 'var(--font-casual)',
                                fontWeight: isChecked ? 700 : 500,
                                cursor: 'pointer'
                              }}
                            >
                              <span
                                style={{
                                  width: '8px',
                                  height: '8px',
                                  borderRadius: 'var(--md-shape-xs)',
                                  backgroundColor: isChecked ? 'var(--solarized-yellow)' : 'transparent',
                                  border: `1.5px solid ${isChecked ? 'var(--solarized-yellow)' : 'var(--md-sys-color-outline)'}`
                                }}
                              />
                              <span>{cohort.name}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Modal Footer / Save Action */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 'var(--space-3)',
              paddingTop: 'var(--space-3)',
              borderTop: '1px solid var(--md-sys-color-outline-variant)'
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="spring-tactile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-6)',
                borderRadius: 'var(--md-shape-full)',
                backgroundColor: 'var(--solarized-green)',
                color: 'var(--md-sys-color-surface)',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.875rem',
                fontFamily: 'var(--font-casual)',
                cursor: 'pointer',
                boxShadow: 'var(--caelestia-glow)'
              }}
            >
              <Check size={16} strokeWidth={2.5} />
              <span>{t('schools.apply')}</span>
            </button>
          </div>
        </div>
      </div>,
      document.body
    )
  ) : null

  return (
    <div style={{ width: '100%', ...style }} className={className}>
      {/* Interactive Pills Display on Card */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
        {selectedSchools.map((school) => {
          const cohortsForSchool = (selectedCohorts[school.id] || [])
            .map((cid) => school.cohorts.find((c) => c.id === cid))
            .filter((c): c is { id: string; name: string } => Boolean(c))

          return (
            <div
              key={school.id}
              tabIndex={0}
              role="button"
              aria-label={`${t('schools.editTooltip')}: ${school.shortName}`}
              onClick={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsOpen(true)
                }
              }}
              className="spring-tactile"
              title={t('schools.editTooltip')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-1)',
                padding: 'var(--space-1) var(--space-2)',
                borderRadius: 'var(--md-shape-full)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--solarized-cyan)',
                color: 'var(--md-sys-color-on-surface)',
                cursor: 'pointer',
                boxShadow: 'var(--caelestia-shadow)',
                backdropFilter: 'var(--caelestia-blur)',
                outline: 'none'
              }}
            >
              {/* School Logo with Fallback */}
              {school.logoUrl ? (
                <img
                  src={school.logoUrl}
                  alt={school.name}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: 'var(--md-shape-xs)',
                    objectFit: 'contain',
                    flexShrink: 0
                  }}
                />
              ) : (
                <Building2 size={16} color="var(--solarized-cyan)" style={{ flexShrink: 0 }} />
              )}

              <span
                style={{
                  fontFamily: 'var(--font-casual)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--solarized-cyan)'
                }}
              >
                {school.shortName}
              </span>

              <span style={{ opacity: 0.5, fontSize: '0.7rem' }}>&gt;</span>

              {cohortsForSchool.length > 0 ? (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                  {cohortsForSchool.map((cohort) => (
                    <span
                      key={cohort.id}
                      style={{
                        fontFamily: 'var(--font-casual)',
                        fontSize: '0.725rem',
                        fontWeight: 600,
                        color: 'var(--solarized-yellow)',
                        backgroundColor: 'rgba(181, 137, 0, 0.15)',
                        padding: '2px var(--space-1)',
                        borderRadius: 'var(--md-shape-xs)'
                      }}
                    >
                      {cohort.name}
                    </span>
                  ))}
                </div>
              ) : (
                <span
                  style={{
                    fontFamily: 'var(--font-casual)',
                    fontSize: '0.75rem',
                    color: 'var(--md-sys-color-on-surface-variant)',
                    fontStyle: 'italic'
                  }}
                >
                  {t('schools.noCohortSelected')}
                </span>
              )}

              {/* Remove school button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onRemoveSchool(school.id)
                }}
                className="spring-tactile"
                title={t('schools.removeSchool').replace('{name}', school.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  padding: 'var(--space-1)',
                  marginLeft: 'var(--space-1)',
                  color: 'var(--md-sys-color-on-surface-variant)',
                  cursor: 'pointer',
                  opacity: 0.75
                }}
              >
                <X size={12} />
              </button>
            </div>
          )
        })}

        {/* Add / Manage Schools Pill Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="spring-tactile"
          title={t('schools.selectSchoolsAndCohorts')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: 'var(--space-1) var(--space-3)',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            border: '1px dashed var(--md-sys-color-outline-variant)',
            color: 'var(--solarized-cyan)',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-casual)',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <Plus size={16} />
          <span>{selectedSchools.length === 0 ? t('schools.selectSchoolFirst') : t('schools.addSchool')}</span>
          <ChevronDown size={14} style={{ opacity: 0.8 }} />
        </button>
      </div>

      {/* Render Portal Modal Dialog */}
      {modalContent}
    </div>
  )
}
