import React, { useState, useRef, useEffect } from 'react'
import { Pencil, Check, X } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'

export interface EditableFieldProps {
  value: string
  onSave: (newValue: string) => void
  label?: string
  placeholder?: string
  variant?: 'title' | 'subtitle' | 'body' | 'badge' | 'multiline' | 'mono'
  color?: string
  className?: string
  style?: React.CSSProperties
  readOnly?: boolean
}

export const EditableField: React.FC<EditableFieldProps> = ({
  value,
  onSave,
  label,
  placeholder,
  variant = 'body',
  color,
  className = '',
  style,
  readOnly = false
}) => {
  const { t } = useI18n()
  const defaultPlaceholder = placeholder || t('editable.placeholder')
  const [isEditing, setIsEditing] = useState(false)
  const [currentText, setCurrentText] = useState(value)
  const [isHovered, setIsHovered] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  // Sync internal state when external value changes
  useEffect(() => {
    setCurrentText(value)
  }, [value])

  // Auto-focus when entering edit mode
  useEffect(() => {
    if (isEditing) {
      setTimeout(() => {
        if (inputRef.current) {
          if (typeof inputRef.current.focus === 'function') {
            inputRef.current.focus()
          }
          if (typeof inputRef.current.select === 'function') {
            inputRef.current.select()
          }
        }
      }, 50)
    }
  }, [isEditing])

  const handleCommit = () => {
    const trimmed = currentText.trim()
    if (trimmed !== value) {
      onSave(trimmed || value)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setCurrentText(value)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (variant !== 'multiline' && e.key === 'Enter') {
      e.preventDefault()
      handleCommit()
    } else if (variant === 'multiline' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleCommit()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      handleCancel()
    }
  }

  // Variant Typography Styles
  const getTypographyStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'title':
        return {
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: 'var(--font-style-casual)',
          fontSize: '1.45rem',
          fontWeight: 800,
          lineHeight: 1.25,
          color: color || 'var(--md-sys-color-on-surface)'
        }
      case 'subtitle':
        return {
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: 'var(--font-style-casual)',
          fontSize: '0.95rem',
          fontWeight: 600,
          color: color || 'var(--md-sys-color-on-surface-variant)'
        }
      case 'mono':
        return {
          fontFamily: 'var(--font-mono)',
          fontVariationSettings: 'var(--font-style-mono)',
          fontSize: '0.85rem',
          fontWeight: 700,
          lineHeight: 1.4,
          color: color || 'var(--md-sys-color-on-surface)'
        }
      case 'badge':
        return {
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: 'var(--font-style-casual)',
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: color || 'var(--solarized-cyan)'
        }
      case 'multiline':
      case 'body':
      default:
        return {
          fontFamily: 'var(--font-casual)',
          fontVariationSettings: 'var(--font-style-casual)',
          fontSize: '0.875rem',
          fontWeight: 400,
          lineHeight: 1.5,
          color: color || 'var(--md-sys-color-on-surface)'
        }
    }
  }

  if (isEditing && !readOnly) {
    return (
      <div
        className="m3-fade-through"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
          width: '100%',
          ...style
        }}
      >
        {variant === 'multiline' ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={currentText}
            onChange={(e) => setCurrentText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleCommit}
            rows={3}
            style={{
              width: '100%',
              padding: '0.6rem 0.8rem',
              borderRadius: 'var(--md-shape-md)',
              backgroundColor: 'var(--md-sys-color-surface-container-highest)',
              border: '1.5px solid var(--md-sys-color-primary)',
              color: 'var(--md-sys-color-on-surface)',
              fontFamily: 'var(--font-casual)',
              fontSize: '0.875rem',
              lineHeight: 1.5,
              resize: 'vertical',
              outline: 'none',
              boxShadow: 'var(--caelestia-glow)'
            }}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={currentText}
            onChange={(e) => setCurrentText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleCommit}
            style={{
              width: '100%',
              padding: variant === 'badge' ? '0.2rem 0.5rem' : '0.3rem 0.55rem',
              borderRadius: variant === 'badge' ? 'var(--md-shape-full)' : 'var(--md-shape-sm)',
              backgroundColor: 'var(--md-sys-color-surface-container-highest)',
              border: '1.5px solid var(--md-sys-color-primary)',
              color: color || 'var(--md-sys-color-on-surface)',
              outline: 'none',
              boxShadow: 'var(--caelestia-glow)',
              ...getTypographyStyle()
            }}
          />
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem' }}>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault()
              handleCommit()
            }}
            title={t('editable.saveTooltip')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '24px',
              height: '24px',
              borderRadius: 'var(--md-shape-full)',
              backgroundColor: 'var(--solarized-green)',
              color: 'var(--md-sys-color-surface)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <Check size={14} />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault()
              handleCancel()
            }}
            title={t('editable.cancelTooltip')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '24px',
              height: '24px',
              borderRadius: 'var(--md-shape-full)',
              backgroundColor: 'var(--md-sys-color-surface-container-high)',
              color: 'var(--md-sys-color-on-surface-variant)',
              border: '1px solid var(--md-sys-color-outline-variant)',
              cursor: 'pointer'
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>
    )
  }

  const editLabel = label || t('editable.defaultField')

  return (
    <div
      onClick={() => !readOnly && setIsEditing(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`spring-tactile ${className}`}
      title={readOnly ? undefined : t('editable.clickToEdit').replace('{field}', editLabel)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        cursor: readOnly ? 'default' : 'pointer',
        padding: '0.15rem 0.35rem',
        borderRadius: 'var(--md-shape-sm)',
        backgroundColor: isHovered && !readOnly ? 'var(--activity-atom-bg)' : 'transparent',
        borderBottom: isHovered && !readOnly ? '1px dashed var(--md-sys-color-primary)' : '1px solid transparent',
        transition: 'background-color 0.15s ease, border-color 0.15s ease',
        maxWidth: '100%',
        ...style
      }}
    >
      <span
        style={{
          ...getTypographyStyle(),
          wordBreak: 'break-word',
          opacity: currentText ? 1 : 0.6
        }}
      >
        {currentText || defaultPlaceholder}
      </span>

      {!readOnly && isHovered && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            color: 'var(--md-sys-color-primary)',
            opacity: 0.85,
            flexShrink: 0
          }}
        >
          <Pencil size={12} />
        </span>
      )}
    </div>
  )
}
