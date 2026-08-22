import type { School, Cohort, Module, Catalog } from './types'

export interface MockPersona {
  id: string
  name: string
  email: string
  role: 'admin' | 'student' | 'instructor'
  githubUsername: string
  avatarUrl: string
  title: string
  description: string
  schoolId?: string
  cohortId?: string
  studentProfile?: {
    firstName: string
    lastName: string
    photoUrl: string
  }
}

export const MOCK_ADMIN_PERSONA: MockPersona = {
  id: 'usr-admin-aptitek',
  name: 'Aptitek (Administrator)',
  email: 'admin@aptispace.edu',
  role: 'admin',
  githubUsername: 'aptitek',
  avatarUrl: 'https://avatars.githubusercontent.com/aptitek',
  title: 'Administrator',
  description: 'Full platform access & edge configuration'
}

export const MOCK_STUDENT_PERSONA: MockPersona = {
  id: 'usr-student-elena',
  name: 'Elena Rostova',
  email: 'elena.rostova@aptispace.edu',
  role: 'student',
  githubUsername: 'elena-rostova',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  title: 'Cadet Student',
  description: 'Edge Architect Track • AptiSpace Academy',
  schoolId: 'sch-aptispace',
  cohortId: 'coh-masters',
  studentProfile: {
    firstName: 'Elena',
    lastName: 'ROSTOVA',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
  }
}

export const MOCK_PERSONAS: MockPersona[] = [
  MOCK_ADMIN_PERSONA,
  MOCK_STUDENT_PERSONA
]

export const MOCK_SCHOOLS: (School & { cohorts: Omit<Cohort, 'createdAt' | 'updatedAt'>[] })[] = [
  {
    id: 'sch-aptispace',
    name: 'AptiSpace Academy',
    slug: 'aptispace-academy',
    logoUrl: '/favicon.svg',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    cohorts: [
      { id: 'coh-2026-a', schoolId: 'sch-aptispace', name: 'Cohort 2026-A', academicYear: '2025-2026' },
      { id: 'coh-2026-b', schoolId: 'sch-aptispace', name: 'Cohort 2026-B', academicYear: '2025-2026' },
      { id: 'coh-masters', schoolId: 'sch-aptispace', name: 'Edge Architect Track', academicYear: '2026-2027' },
      { id: 'coh-research', schoolId: 'sch-aptispace', name: 'Quantum Core Lab', academicYear: '2026-2027' }
    ]
  },
  {
    id: 'sch-epitech',
    name: 'Epitech Digital',
    slug: 'epitech-digital',
    logoUrl: 'https://cdn.worldvectorlogo.com/logos/epitech.svg',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    cohorts: [
      { id: 'coh-promo-2026', schoolId: 'sch-epitech', name: 'Promo 2026', academicYear: '2025-2026' },
      { id: 'coh-promo-2027', schoolId: 'sch-epitech', name: 'Promo 2027', academicYear: '2026-2027' },
      { id: 'coh-msc', schoolId: 'sch-epitech', name: 'MSc Master', academicYear: '2026-2027' }
    ]
  },
  {
    id: 'sch-polytechnique',
    name: 'École Polytechnique',
    slug: 'ecole-polytechnique',
    logoUrl: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    cohorts: [
      { id: 'coh-x2026', schoolId: 'sch-polytechnique', name: 'Promo X2026', academicYear: '2025-2026' },
      { id: 'coh-x2025', schoolId: 'sch-polytechnique', name: 'Promo X2025', academicYear: '2024-2025' },
      { id: 'coh-inf', schoolId: 'sch-polytechnique', name: 'Master Info', academicYear: '2025-2026' }
    ]
  }
]

export const MOCK_CATALOGS: Catalog[] = [
  {
    id: 'cat-core-2026',
    name: 'Edge & Cloud Architecture 2026',
    description: 'Mastery curriculum for Cloudflare Edge computing, D1, KV, and distributed web frameworks.',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
  }
]

export const MOCK_MODULES: Module[] = [
  {
    id: 'mod-edge-101',
    catalogId: 'cat-core-2026',
    title: 'Cloudflare Edge & Serverless Architecture',
    code: 'EDGE-101',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
  }
]
