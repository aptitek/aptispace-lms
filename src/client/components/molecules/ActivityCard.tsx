import React from 'react'
import { Card } from '../atoms/Card'
import { Badge } from '../atoms/Badge'
import { GameCard } from '../atoms/GameCard'
import { useI18n } from '../../i18n/I18nContext'
import { Atom, FlaskConical, Award, AlertCircle, ExternalLink, ArrowRight } from 'lucide-react'
import type { Activity } from '../../../shared/types'

export interface ActivityCardProps {
  activity: Activity & { tags?: string[] }
  onSelect?: (activity: Activity) => void
  index?: number
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onSelect,
  index = 0
}) => {
  const { t } = useI18n()
  const staggerClass = `animate-stagger-item stagger-${(index % 6) + 1}`

  const getTypeIcon = () => {
    switch (activity.type) {
      case 'atom':
        return <Atom size={16} color="var(--activity-atom-color)" />
      case 'lab':
        return <FlaskConical size={16} color="var(--activity-lab-color)" />
      case 'evaluation':
        return <Award size={16} color="var(--activity-eval-color)" />
      default:
        return null
    }
  }

  const cardFront = (
    <Card
      variant="acrylic"
      interactive
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '220px'
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Badge type={activity.type}>
              {getTypeIcon()}
              <span>{activity.type}</span>
            </Badge>
            {activity.isLegacy && (
              <Badge type="legacy" size="sm">
                <AlertCircle size={12} color="var(--activity-legacy-color)" />
                <span>{t('common.legacy')}</span>
              </Badge>
            )}
          </div>
          {activity.contentUrl && (
            <span
              className="m3-mono"
              style={{
                fontSize: '0.75rem',
                color: 'var(--md-sys-color-on-surface-variant)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <ExternalLink size={12} />
              {activity.contentUrl.split('/').pop()}
            </span>
          )}
        </div>

        <h3
          className="m3-headline-medium"
          style={{
            marginBottom: '0.5rem',
            fontSize: '1.25rem',
            color: 'var(--md-sys-color-on-surface)'
          }}
        >
          {activity.title}
        </h3>

        {activity.tags && activity.tags.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginTop: '0.75rem',
              marginBottom: '1rem'
            }}
          >
            {activity.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--md-shape-sm)',
                  backgroundColor: 'var(--md-sys-color-surface-container-high)',
                  color: 'var(--md-sys-color-on-surface-variant)',
                  border: '1px solid var(--md-sys-color-outline-variant)'
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '1.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--caelestia-glass-border)'
        }}
      >
        <span
          className="m3-mono"
          style={{
            fontSize: '0.75rem',
            color: 'var(--md-sys-color-on-surface-variant)'
          }}
        >
          ID: {activity.id.slice(0, 8)}
        </span>
        <md-filled-tonal-button
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation()
            onSelect?.(activity)
          }}
          style={{
            fontSize: '0.8125rem',
            fontFamily: 'var(--font-casual)',
            fontWeight: 700
          }}
        >
          <ArrowRight slot="icon" size={14} />
          {t('common.explore')}
        </md-filled-tonal-button>
      </div>
    </Card>
  )

  return (
    <GameCard
      front={cardFront}
      className={staggerClass}
      enableTilt={true}
      glareEnable={true}
    />
  )
}
