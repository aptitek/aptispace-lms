import React, { useState } from 'react'
import Tilt from 'react-parallax-tilt'
import ReactCardFlip from 'react-card-flip'
import { Card } from './Card'

export interface GameCardProps {
  front: React.ReactNode
  back?: React.ReactNode
  enableTilt?: boolean
  glareEnable?: boolean
  className?: string
  style?: React.CSSProperties
  onFlip?: (isFlipped: boolean) => void
}

export const GameCard: React.FC<GameCardProps> = ({
  front,
  back,
  enableTilt = true,
  glareEnable = true,
  className = '',
  style,
  onFlip
}) => {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleToggleFlip = () => {
    if (!back) return
    const nextState = !isFlipped
    setIsFlipped(nextState)
    onFlip?.(nextState)
  }

  const cardContent = (
    <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
      <div onClick={back ? handleToggleFlip : undefined} style={{ height: '100%' }}>
        {front}
      </div>
      <div onClick={back ? handleToggleFlip : undefined} style={{ height: '100%' }}>
        {back || front}
      </div>
    </ReactCardFlip>
  )

  if (!enableTilt) {
    return <div style={{ ...style }} className={className}>{cardContent}</div>
  }

  return (
    <Tilt
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      perspective={1000}
      scale={1.02}
      glareEnable={glareEnable}
      glareMaxOpacity={0.18}
      glareColor="#2aa198"
      glarePosition="all"
      glareBorderRadius="var(--md-shape-xl)"
      transitionSpeed={450}
      className={className}
      style={{
        borderRadius: 'var(--md-shape-xl)',
        height: '100%',
        ...style
      }}
    >
      {cardContent}
    </Tilt>
  )
}
