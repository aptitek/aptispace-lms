import React from 'react'
import { Card } from '../atoms/Card'
import { Skeleton } from '../atoms/Skeleton'

export const ActivityCardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <Card
      variant="acrylic"
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '220px'
      }}
    >
      <div>
        {/* Header Badges Skeleton */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}
        >
          <Skeleton variant="pill" width="90px" height="26px" />
          <Skeleton variant="text" width="110px" height="14px" />
        </div>

        {/* Title Skeleton */}
        <Skeleton variant="text" width="85%" height="24px" style={{ marginBottom: '0.5rem' }} />
        <Skeleton variant="text" width="60%" height="24px" style={{ marginBottom: '1rem' }} />

        {/* Tags Skeleton */}
        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.75rem' }}>
          <Skeleton variant="pill" width="65px" height="22px" />
          <Skeleton variant="pill" width="75px" height="22px" />
          <Skeleton variant="pill" width="55px" height="22px" />
        </div>
      </div>

      {/* Footer Actions Skeleton */}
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
        <Skeleton variant="text" width="80px" height="14px" />
        <Skeleton variant="pill" width="85px" height="32px" />
      </div>
    </Card>
  )
}
