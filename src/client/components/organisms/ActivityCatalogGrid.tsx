import React from 'react'
import { ActivityCard } from '../molecules/ActivityCard'
import { ActivityCardSkeleton } from '../molecules/ActivityCardSkeleton'
import { Card } from '../atoms/Card'
import { useI18n } from '../../i18n/I18nContext'
import { Sparkles } from 'lucide-react'
import type { Activity } from '../../../shared/types'

export interface ActivityCatalogGridProps {
  activities: (Activity & { tags?: string[] })[]
  onSelectActivity?: (activity: Activity) => void
  isLoading?: boolean
}

export const ActivityCatalogGrid: React.FC<ActivityCatalogGridProps> = ({
  activities,
  onSelectActivity,
  isLoading = false
}) => {
  const { t } = useI18n()

  if (isLoading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem',
          width: '100%'
        }}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <ActivityCardSkeleton
            key={idx}
            className={`animate-stagger-item stagger-${(idx % 6) + 1}`}
          />
        ))}
      </div>
    )
  }

  if (activities.length === 0) {
    return (
      <Card
        variant="acrylic"
        className="m3-pop-enter"
        style={{
          textAlign: 'center',
          padding: '3.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem'
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--md-shape-full)',
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Sparkles size={24} color="var(--md-sys-color-primary)" />
        </div>
        <h4 className="m3-headline-medium" style={{ fontSize: '1.25rem' }}>
          {t('activities.emptyTitle')}
        </h4>
        <p style={{ color: 'var(--md-sys-color-on-surface-variant)', maxWidth: '400px' }}>
          {t('activities.emptyDescription')}
        </p>
      </Card>
    )
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem',
        width: '100%'
      }}
    >
      {activities.map((activity, index) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          index={index}
          onSelect={onSelectActivity}
        />
      ))}
    </div>
  )
}
