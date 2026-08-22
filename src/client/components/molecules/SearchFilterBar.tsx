import React from 'react'
import { Input } from '../atoms/Input'
import { Chip } from '../atoms/Chip'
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
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        width: '100%'
      }}
    >
      <Input
        label="Search learning activities"
        placeholder="Filter by title, module, tag or keyword..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        icon={<Search size={18} />}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          flexWrap: 'wrap'
        }}
      >
        <Chip
          label={`All Activities (${counts.all})`}
          selected={selectedType === 'all'}
          onClick={() => onTypeSelect('all')}
        />
        <Chip
          label={`Atoms (${counts.atom})`}
          icon={<Atom size={14} color="var(--activity-atom-color)" />}
          selected={selectedType === 'atom'}
          onClick={() => onTypeSelect('atom')}
          color="var(--activity-atom-color)"
        />
        <Chip
          label={`Labs (${counts.lab})`}
          icon={<FlaskConical size={14} color="var(--activity-lab-color)" />}
          selected={selectedType === 'lab'}
          onClick={() => onTypeSelect('lab')}
          color="var(--activity-lab-color)"
        />
        <Chip
          label={`Evaluations (${counts.evaluation})`}
          icon={<Award size={14} color="var(--activity-eval-color)" />}
          selected={selectedType === 'evaluation'}
          onClick={() => onTypeSelect('evaluation')}
          color="var(--activity-eval-color)"
        />
      </div>
    </div>
  )
}
