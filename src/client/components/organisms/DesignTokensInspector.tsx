import React, { useState } from 'react'
import { Card } from '../atoms/Card'
import { Button } from '../atoms/Button'
import { Sliders, Palette, Type, Sparkles } from 'lucide-react'

export const DesignTokensInspector: React.FC = () => {
  const [casualValue, setCasualValue] = useState<number>(1)
  const [weightValue, setWeightValue] = useState<number>(600)
  const [slantValue, setSlantValue] = useState<number>(0)
  const [monoValue, setMonoValue] = useState<number>(0)

  const solarizedSwatches = [
    { name: 'Base03', hex: '#002b36', role: 'Dark Bg' },
    { name: 'Base02', hex: '#073642', role: 'Dark Surface' },
    { name: 'Base01', hex: '#586e75', role: 'Muted / Border' },
    { name: 'Base0', hex: '#839496', role: 'Text Primary' },
    { name: 'Base2', hex: '#eee8d5', role: 'Light Surface' },
    { name: 'Base3', hex: '#fdf6e3', role: 'Light Bg' },
    { name: 'Cyan', hex: '#2aa198', role: 'Atoms / Primary' },
    { name: 'Blue', hex: '#268bd2', role: 'Labs / Links' },
    { name: 'Magenta', hex: '#d33682', role: 'Evaluations' },
    { name: 'Violet', hex: '#6c71c4', role: 'Secondary' },
    { name: 'Yellow', hex: '#b58900', role: 'Accent / Warning' },
    { name: 'Green', hex: '#859900', role: 'Success' }
  ]

  return (
    <Card
      variant="acrylic"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem',
        marginTop: '2rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Palette size={20} color="var(--md-sys-color-primary)" />
          <h3 className="m3-headline-medium" style={{ fontSize: '1.35rem' }}>
            Design System Live Inspector (M3 Expressive + Solarized + Recursive)
          </h3>
        </div>
        <Button
          variant="outlined"
          size="sm"
          onClick={() => {
            setCasualValue(1)
            setWeightValue(600)
            setSlantValue(0)
            setMonoValue(0)
          }}
        >
          Reset Axes
        </Button>
      </div>

      {/* Solarized Palette Swatches */}
      <div>
        <h4
          className="m3-label-large"
          style={{ marginBottom: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}
        >
          Solarized Primitive & Semantic Swatches
        </h4>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
            gap: '0.75rem'
          }}
        >
          {solarizedSwatches.map((swatch) => (
            <div
              key={swatch.name}
              style={{
                backgroundColor: 'var(--md-sys-color-surface-container)',
                border: '1px solid var(--md-sys-color-outline-variant)',
                borderRadius: 'var(--md-shape-md)',
                padding: '0.6rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: 'var(--md-shape-sm)',
                  backgroundColor: swatch.hex,
                  border: '1px solid rgba(255,255,255,0.2)',
                  flexShrink: 0
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 700 }}>{swatch.name}</div>
                <div
                  className="m3-mono"
                  style={{ fontSize: '0.7rem', color: 'var(--md-sys-color-on-surface-variant)' }}
                >
                  {swatch.hex}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recursive Variable Font Axes Playground */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Type size={18} color="var(--solarized-violet)" />
          <h4 className="m3-label-large" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
            Recursive Variable Font Axis Tuning
          </h4>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '1.25rem'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Casual Axis (`CASL`):</span>
              <span className="m3-mono">{casualValue.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={casualValue}
              onChange={(e) => setCasualValue(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--md-sys-color-primary)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Weight (`wght`):</span>
              <span className="m3-mono">{weightValue}</span>
            </div>
            <input
              type="range"
              min="300"
              max="900"
              step="50"
              value={weightValue}
              onChange={(e) => setWeightValue(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--md-sys-color-primary)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Slant (`slnt`):</span>
              <span className="m3-mono">{slantValue}°</span>
            </div>
            <input
              type="range"
              min="-15"
              max="0"
              step="1"
              value={slantValue}
              onChange={(e) => setSlantValue(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--md-sys-color-primary)' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Monospace (`MONO`):</span>
              <span className="m3-mono">{monoValue.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={monoValue}
              onChange={(e) => setMonoValue(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--md-sys-color-primary)' }}
            />
          </div>
        </div>

        {/* Live Font Sandbox Display */}
        <div
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
            padding: '1.5rem',
            borderRadius: 'var(--md-shape-lg)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-casual)',
              fontVariationSettings: `'CASL' ${casualValue}, 'wght' ${weightValue}, 'slnt' ${slantValue}, 'MONO' ${monoValue}`,
              fontSize: '1.75rem',
              lineHeight: 1.3,
              marginBottom: '0.5rem',
              color: 'var(--md-sys-color-on-surface)'
            }}
          >
            AptiSpace LMS: Hands-on learning with edge performance & tactile aesthetics.
          </p>
          <span
            className="m3-mono"
            style={{
              fontSize: '0.75rem',
              color: 'var(--md-sys-color-on-surface-variant)'
            }}
          >
            CSS: font-variation-settings: 'CASL' {casualValue}, 'wght' {weightValue}, 'slnt' {slantValue}, 'MONO' {monoValue};
          </span>
        </div>
      </div>
    </Card>
  )
}
