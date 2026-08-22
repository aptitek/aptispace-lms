import React from 'react'
import { useI18n } from '../../i18n/I18nContext'
import { Search, Atom, FlaskConical, Award } from 'lucide-react'
import type { ActivityType } from '../../../shared/types'

export interface SearchFilterBarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedType: ActivityType | 'all'
  onTypeSelect: (type: ActivityType | 'all') => void
  counts: { all: number; atom: number; lab: number; evaluation: number }
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeSelect,
  counts
}) => {
  const { t } = useI18n()

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        width: '100%'
      }}
    >
      <md-outlined-text-field
        label={t('activities.searchLabel')}
        placeholder={t('activities.searchPlaceholder')}
        value={searchQuery}
        onInput={(e: any) => onSearchChange(e.target.value)}
        style={{
          width: '100%',
          fontFamily: 'var(--font-casual)',
          '--md-outlined-text-field-container-shape': 'var(--md-shape-lg)',
          '--md-outlined-text-field-outline-color': 'var(--md-sys-color-outline-variant)',
          '--md-outlined-text-field-focus-outline-color': 'var(--md-sys-color-primary)',
          '--md-outlined-text-field-input-text-color': 'var(--md-sys-color-on-surface)'
        }}
      >
        <Search slot="leading-icon" size={18} />
      </md-outlined-text-field>

      <md-chip-set>
        <md-filter-chip
          label={`${t('activities.allCount')} (${counts.all})`}
          selected={selectedType === 'all' ? true : undefined}
          onClick={() => onTypeSelect('all')}
        />
        <md-filter-chip
          label={`${t('activities.atomsCount')} (${counts.atom})`}
          selected={selectedType === 'atom' ? true : undefined}
          onClick={() => onTypeSelect('atom')}
          style={{
            '--md-filter-chip-selected-container-color': 'var(--activity-atom-bg)',
            '--md-filter-chip-selected-label-text-color': 'var(--activity-atom-color)'
          }}
        >
          <Atom slot="icon" size={14} color="var(--activity-atom-color)" />
        </md-filter-chip>
        <md-filter-chip
          label={`${t('activities.labsCount')} (${counts.lab})`}
          selected={selectedType === 'lab' ? true : undefined}
          onClick={() => onTypeSelect('lab')}
          style={{
            '--md-filter-chip-selected-container-color': 'var(--activity-lab-bg)',
            '--md-filter-chip-selected-label-text-color': 'var(--activity-lab-color)'
          }}
        >
          <FlaskConical slot="icon" size={14} color="var(--activity-lab-color)" />
        </md-filter-chip>
        <md-filter-chip
          label={`${t('activities.evaluationsCount')} (${counts.evaluation})`}
          selected={selectedType === 'evaluation' ? true : undefined}
          onClick={() => onTypeSelect('evaluation')}
          style={{
            '--md-filter-chip-selected-container-color': 'var(--activity-eval-bg)',
            '--md-filter-chip-selected-label-text-color': 'var(--activity-eval-color)'
          }}
        >
          <Award slot="icon" size={14} color="var(--activity-eval-color)" />
        </md-filter-chip>
      </md-chip-set>
    </div>
  )
}
