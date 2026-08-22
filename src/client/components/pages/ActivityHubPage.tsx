import React, { useState, useMemo, useEffect } from 'react'
import { LmsLayout } from '../templates/LmsLayout'
import { SearchFilterBar } from '../molecules/SearchFilterBar'
import { ActivityCatalogGrid } from '../organisms/ActivityCatalogGrid'
import { DesignTokensInspector } from '../organisms/DesignTokensInspector'
import { Card } from '../atoms/Card'
import { Badge } from '../atoms/Badge'
import { Skeleton } from '../atoms/Skeleton'
import { useI18n } from '../../i18n/I18nContext'
import { triggerActivityCompletion } from '../../utils/confetti'
import {
  Sparkles,
  Layers,
  BookOpen,
  Calendar,
  GraduationCap,
  ExternalLink,
  X,
  RefreshCw,
  Clock,
  MapPin,
  Users,
  FileCode2,
  Award,
  UploadCloud
} from 'lucide-react'
import type { Activity, ActivityType } from '../../../shared/types'

// Seeded learning activities demonstration representing our central 'activities' schema
const INITIAL_ACTIVITIES: (Activity & { tags?: string[]; author?: string })[] = [
  {
    id: 'act-001',
    moduleId: 'mod-arch-01',
    type: 'atom',
    title: 'Clean Architecture & Hexagonal Ports',
    contentUrl: 'content/modules/arch/atoms/01-clean-arch.qmd',
    isLegacy: false,
    author: 'Prof. A. Turing',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Architecture', 'DDD', 'Theory']
  },
  {
    id: 'act-002',
    moduleId: 'mod-edge-02',
    type: 'lab',
    title: 'Cloudflare Workers & D1 CRUD Workshop',
    contentUrl: 'content/modules/edge/labs/02-d1-drizzle-crud.md',
    isLegacy: false,
    author: 'Prof. L. Lamport',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Cloudflare', 'D1', 'Hono', 'Hands-on']
  },
  {
    id: 'act-003',
    moduleId: 'mod-edge-02',
    type: 'evaluation',
    title: 'Multi-Tenant LMS REST API Assessment',
    contentUrl: 'content/modules/edge/eval/01-rest-api-exam.qmd',
    isLegacy: false,
    author: 'Prof. B. Liskov',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Assessment', 'Grading', 'API']
  },
  {
    id: 'act-004',
    moduleId: 'mod-react-03',
    type: 'atom',
    title: 'M3 Motion Principles & Spring Physics',
    contentUrl: 'content/modules/react/atoms/03-m3-expressive.qmd',
    isLegacy: false,
    author: 'M3 Design Team',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Motion', 'M3', 'CSS', 'ContainerTransform']
  },
  {
    id: 'act-005',
    moduleId: 'mod-react-03',
    type: 'lab',
    title: 'Recursive Variable Font Interactive Rice',
    contentUrl: 'content/modules/react/labs/04-recursive-rice.md',
    isLegacy: false,
    author: 'Hyprland Rice Guild',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Typography', 'Hyprland', 'Vite']
  },
  {
    id: 'act-006',
    moduleId: 'mod-legacy-00',
    type: 'lab',
    title: 'Legacy Monolith PHP Session Manager (Deprecated)',
    contentUrl: 'content/legacy/labs/session-php.md',
    isLegacy: true,
    author: 'Legacy Migration Team',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['Legacy', 'Refactor', 'Migration']
  }
]

const TAB_ORDER = ['activities', 'catalog', 'planning', 'students']

export const ActivityHubPage: React.FC = () => {
  const { t } = useI18n()
  const [activeTab, setActiveTab] = useState<string>('activities')
  const [previousTab, setPreviousTab] = useState<string>('activities')
  const [activities] = useState<(Activity & { tags?: string[]; author?: string })[]>(INITIAL_ACTIVITIES)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedType, setSelectedType] = useState<ActivityType | 'all'>('all')
  const [selectedActivity, setSelectedActivity] = useState<(Activity & { tags?: string[]; author?: string }) | null>(null)
  const [modalTab, setModalTab] = useState<'content' | 'rubric' | 'planning' | 'submissions'>('content')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  // Initial simulated loading for realistic skeleton preview
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  // Handle M3 Shared Axis direction (Forward vs Backward)
  const handleTabChange = (newTab: string) => {
    setPreviousTab(activeTab)
    setActiveTab(newTab)
    setSelectedActivity(null)
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 350)
  }

  const isForward = useMemo(() => {
    const prevIdx = TAB_ORDER.indexOf(previousTab)
    const nextIdx = TAB_ORDER.indexOf(activeTab)
    return nextIdx >= prevIdx
  }, [previousTab, activeTab])

  const triggerReload = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 650)
  }

  const counts = useMemo(() => {
    return {
      all: activities.length,
      atom: activities.filter((a) => a.type === 'atom').length,
      lab: activities.filter((a) => a.type === 'lab').length,
      evaluation: activities.filter((a) => a.type === 'evaluation').length
    }
  }, [activities])

  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      const matchesType = selectedType === 'all' || act.type === selectedType
      const matchesQuery =
        searchQuery.trim() === '' ||
        act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesType && matchesQuery
    })
  }, [activities, searchQuery, selectedType])

  return (
    <LmsLayout activeTab={activeTab} onTabChange={handleTabChange}>
      {/* Top Header & M3 Motion Showcase Control */}
      <section style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Badge type="atom" size="sm">
              <Sparkles size={13} color="var(--activity-atom-color)" />
              <span>{t('activities.heroBadge')}</span>
            </Badge>
          </div>

          <h2 className="m3-display-medium" style={{ color: 'var(--md-sys-color-on-surface)', marginBottom: '0.5rem' }}>
            {activeTab === 'activities' && (
              <>{t('activities.heroTitlePrefix')} <span style={{ color: 'var(--md-sys-color-primary)' }}>{t('activities.heroTitleHighlight')}</span></>
            )}
            {activeTab === 'catalog' && (
              <>{t('catalogs.titlePrefix')} <span style={{ color: 'var(--solarized-blue)' }}>{t('catalogs.titleHighlight')}</span></>
            )}
            {activeTab === 'planning' && (
              <>{t('planning.titlePrefix')} <span style={{ color: 'var(--solarized-magenta)' }}>{t('planning.titleHighlight')}</span></>
            )}
            {activeTab === 'students' && (
              <>{t('students.titlePrefix')} <span style={{ color: 'var(--solarized-violet)' }}>{t('students.titleHighlight')}</span></>
            )}
          </h2>
          <p
            className="m3-body-large"
            style={{ color: 'var(--md-sys-color-on-surface-variant)', maxWidth: '720px', lineHeight: 1.6 }}
          >
            {t('activities.heroDescription')}
          </p>
        </div>

        <md-filled-tonal-button
          onClick={triggerReload}
          style={{ fontSize: '0.8125rem', fontFamily: 'var(--font-casual)' }}
        >
          <RefreshCw slot="icon" size={14} className={isLoading ? 'animate-spin' : ''} />
          {isLoading ? t('common.shimmering') : t('activities.simulateReload')}
        </md-filled-tonal-button>
      </section>

      {/* Dynamic Tab Views with M3 Shared Axis Easing */}
      <div className={isForward ? 'm3-shared-axis-forward' : 'm3-shared-axis-backward'}>
        {activeTab === 'activities' && (
          <div key="tab-activities" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Search & Filter Header with M3 Fade Through */}
            <Card variant="acrylic">
              {isLoading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Skeleton variant="rectangular" height="52px" borderRadius="var(--md-shape-lg)" />
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <Skeleton variant="pill" width="120px" height="34px" />
                    <Skeleton variant="pill" width="100px" height="34px" />
                    <Skeleton variant="pill" width="90px" height="34px" />
                    <Skeleton variant="pill" width="130px" height="34px" />
                  </div>
                </div>
              ) : (
                <SearchFilterBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedType={selectedType}
                  onTypeSelect={setSelectedType}
                  counts={counts}
                />
              )}
            </Card>

            {/* M3 Container Transform Expanded Inspection View */}
            {selectedActivity && !isLoading && (
              <Card
                variant="acrylic"
                className="m3-container-transform"
                style={{
                  borderColor: 'var(--md-sys-color-primary)',
                  boxShadow: 'var(--caelestia-shadow), var(--caelestia-glow)',
                  position: 'relative'
                }}
              >
                {/* Header with Title and Close Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--caelestia-glass-border)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <Badge type={selectedActivity.type}>{selectedActivity.type}</Badge>
                      {selectedActivity.isLegacy && <Badge type="legacy">{t('common.legacy')}</Badge>}
                      <span className="m3-mono" style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                        UUID: {selectedActivity.id}
                      </span>
                    </div>
                    <h3 className="m3-headline-medium" style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>
                      {selectedActivity.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      Module: <strong>{selectedActivity.moduleId}</strong> • Source: <code>{selectedActivity.contentUrl}</code>
                    </p>
                  </div>

                  <md-icon-button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    aria-label={t('common.close')}
                  >
                    <X size={18} />
                  </md-icon-button>
                </div>

                {/* Sub-Navigation using official Google MD3 Tabs */}
                <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--caelestia-glass-border)' }}>
                  <md-tabs activeTabIndex={['content', 'rubric', 'planning', 'submissions'].indexOf(modalTab)}>
                    <md-secondary-tab active={modalTab === 'content'} onClick={() => setModalTab('content')}>
                      <FileCode2 slot="icon" size={15} />
                      {t('activities.tabs.content')}
                    </md-secondary-tab>
                    <md-secondary-tab active={modalTab === 'rubric'} onClick={() => setModalTab('rubric')}>
                      <Award slot="icon" size={15} />
                      {t('activities.tabs.rubric')}
                    </md-secondary-tab>
                    <md-secondary-tab active={modalTab === 'planning'} onClick={() => setModalTab('planning')}>
                      <Calendar slot="icon" size={15} />
                      {t('activities.tabs.planning')}
                    </md-secondary-tab>
                    <md-secondary-tab active={modalTab === 'submissions'} onClick={() => setModalTab('submissions')}>
                      <UploadCloud slot="icon" size={15} />
                      {t('activities.tabs.submissions')}
                    </md-secondary-tab>
                  </md-tabs>
                </div>

                {/* Sub-Tab Contents */}
                {modalTab === 'content' && (
                  <div className="m3-fade-through">
                    <div
                      style={{
                        backgroundColor: 'var(--md-sys-color-surface-container-high)',
                        padding: '1.25rem',
                        borderRadius: 'var(--md-shape-lg)',
                        border: '1px solid var(--md-sys-color-outline-variant)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <FileCode2 size={18} color="var(--md-sys-color-primary)" />
                        <span className="m3-mono" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          {selectedActivity.contentUrl}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                        Quarto / Markdown specification with integrated unit test suites.
                      </p>
                    </div>
                  </div>
                )}

                {modalTab === 'rubric' && (
                  <div className="m3-fade-through">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                      <div style={{ backgroundColor: 'var(--md-sys-color-surface-container)', padding: '1rem', borderRadius: 'var(--md-shape-md)' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Code Quality & Architecture</div>
                        <div className="m3-mono" style={{ fontSize: '0.8rem', color: 'var(--md-sys-color-primary)' }}>10 pts • Coeff 1.5</div>
                      </div>
                      <div style={{ backgroundColor: 'var(--md-sys-color-surface-container)', padding: '1rem', borderRadius: 'var(--md-shape-md)' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Automated Test Coverage</div>
                        <div className="m3-mono" style={{ fontSize: '0.8rem', color: 'var(--md-sys-color-primary)' }}>10 pts • Coeff 1.0</div>
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === 'planning' && (
                  <div className="m3-fade-through">
                    <p style={{ fontSize: '0.85rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      Séance #1 (Cohorte 2026-A) • Séance #4 (Cohorte 2026-B)
                    </p>
                  </div>
                )}

                {modalTab === 'submissions' && (
                  <div className="m3-fade-through">
                    <p style={{ fontSize: '0.85rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      24 submissions received out of 28 enrolled students. 4 pending review.
                    </p>
                  </div>
                )}

                <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <md-filled-button
                    onClick={() => {
                      triggerActivityCompletion()
                      alert(`Opening content file: ${selectedActivity.contentUrl}`)
                    }}
                    style={{ fontFamily: 'var(--font-casual)', fontWeight: 700 }}
                  >
                    <ExternalLink slot="icon" size={16} />
                    {t('activities.openSourceFile')}
                  </md-filled-button>
                  <md-outlined-button
                    onClick={() => {
                      triggerActivityCompletion()
                      alert(`Attaching activity ${selectedActivity.id} to séance`)
                    }}
                    style={{ fontFamily: 'var(--font-casual)', fontWeight: 700 }}
                  >
                    <Layers slot="icon" size={16} />
                    {t('activities.attachToSeance')}
                  </md-outlined-button>
                </div>
              </Card>
            )}

            {/* Activity Grid */}
            <div key={selectedType} className="m3-fade-through">
              <ActivityCatalogGrid
                activities={filteredActivities}
                isLoading={isLoading}
                onSelectActivity={(act) => {
                  setSelectedActivity(act)
                  setModalTab('content')
                }}
              />
            </div>

            {/* Live Design Tokens & Recursive Typography Inspector */}
            <DesignTokensInspector />
          </div>
        )}

        {/* Tab: Course Catalogs & Modules */}
        {activeTab === 'catalog' && (
          <div key="tab-catalog" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {isLoading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i} variant="acrylic">
                    <Skeleton variant="text" width="40%" height="16px" style={{ marginBottom: '1rem' }} />
                    <Skeleton variant="text" width="80%" height="24px" style={{ marginBottom: '0.5rem' }} />
                    <Skeleton variant="text" width="60%" height="16px" style={{ marginBottom: '1.5rem' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Skeleton variant="pill" width="80px" height="24px" />
                      <Skeleton variant="pill" width="100px" height="32px" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
                <Card variant="acrylic" interactive className="animate-stagger-item stagger-1">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <BookOpen size={18} color="var(--solarized-blue)" />
                    <span className="m3-mono" style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      CATALOG-2026
                    </span>
                  </div>
                  <h3 className="m3-headline-medium" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                    Cloud & Edge Computing Masterclass
                  </h3>
                  <p style={{ color: 'var(--md-sys-color-on-surface-variant)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                    Complete curriculum covering Cloudflare Workers, SQLite D1, R2 storage, Hono REST APIs, and React.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Badge type="atom">12 Activities</Badge>
                    <md-filled-tonal-button style={{ fontSize: '0.8125rem' }}>{t('catalogs.viewModules')}</md-filled-tonal-button>
                  </div>
                </Card>

                <Card variant="acrylic" interactive className="animate-stagger-item stagger-2">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <BookOpen size={18} color="var(--solarized-cyan)" />
                    <span className="m3-mono" style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      CATALOG-IA
                    </span>
                  </div>
                  <h3 className="m3-headline-medium" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                    Modern UI Engineering & Design Systems
                  </h3>
                  <p style={{ color: 'var(--md-sys-color-on-surface-variant)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                    M3 Expressive motion tokens, variable typography with Recursive casual, and Atomic Design architecture.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Badge type="lab">8 Workshops</Badge>
                    <md-filled-tonal-button style={{ fontSize: '0.8125rem' }}>{t('catalogs.viewModules')}</md-filled-tonal-button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* Tab: Planning & Séances */}
        {activeTab === 'planning' && (
          <div key="tab-planning" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {isLoading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} variant="acrylic">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <Skeleton variant="pill" width="120px" height="26px" />
                      <Skeleton variant="text" width="100px" height="18px" />
                    </div>
                    <Skeleton variant="text" width="70%" height="24px" style={{ marginBottom: '0.5rem' }} />
                    <Skeleton variant="text" width="40%" height="16px" />
                  </Card>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Card variant="acrylic" interactive className="animate-stagger-item stagger-1">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={16} color="var(--solarized-magenta)" />
                      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t('planning.seance')} #1 — Edge Storage & D1</span>
                    </div>
                    <span className="m3-mono" style={{ fontSize: '0.8rem', color: 'var(--md-sys-color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} /> 09:00 - 12:30
                    </span>
                  </div>
                  <p style={{ color: 'var(--md-sys-color-on-surface-variant)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    {t('planning.attachedActivities')}: <code>act-001 (Clean Arch Atom)</code> + <code>act-002 (D1 Lab)</code>
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8125rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      <MapPin size={14} /> Lab Room B-204
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      <Users size={14} /> Cohorte 2026-A (28 students)
                    </span>
                  </div>
                </Card>

                <Card variant="acrylic" interactive className="animate-stagger-item stagger-2">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={16} color="var(--solarized-cyan)" />
                      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t('planning.seance')} #2 — REST API Assessment</span>
                    </div>
                    <span className="m3-mono" style={{ fontSize: '0.8rem', color: 'var(--md-sys-color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} /> 14:00 - 17:30
                    </span>
                  </div>
                  <p style={{ color: 'var(--md-sys-color-on-surface-variant)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    {t('planning.attachedActivities')}: <code>act-003 (Multi-Tenant Evaluation)</code>
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8125rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      <MapPin size={14} /> Online / GitHub Classroom
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      <Users size={14} /> Cohorte 2026-A
                    </span>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* Tab: Students & Cohorts */}
        {activeTab === 'students' && (
          <div key="tab-students" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {isLoading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i} variant="acrylic" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Skeleton variant="circular" width="48px" height="48px" />
                    <div style={{ flex: 1 }}>
                      <Skeleton variant="text" width="70%" height="18px" style={{ marginBottom: '0.35rem' }} />
                      <Skeleton variant="text" width="45%" height="14px" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <Card variant="acrylic" interactive className="animate-stagger-item stagger-1" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--md-shape-full)',
                      background: 'linear-gradient(135deg, var(--solarized-cyan), var(--solarized-blue))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: '#002b36'
                    }}
                  >
                    JD
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Jean Dupont</h4>
                    <span className="m3-mono" style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      ID: STU-2026-081 • {t('students.cohort')} A
                    </span>
                  </div>
                </Card>

                <Card variant="acrylic" interactive className="animate-stagger-item stagger-2" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--md-shape-full)',
                      background: 'linear-gradient(135deg, var(--solarized-magenta), var(--solarized-violet))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: '#ffffff'
                    }}
                  >
                    SL
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Sophie Laurent</h4>
                    <span className="m3-mono" style={{ fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                      ID: STU-2026-094 • {t('students.cohort')} A
                    </span>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </LmsLayout>
  )
}
