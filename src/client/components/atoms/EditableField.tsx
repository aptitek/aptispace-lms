import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from 'react'
import { Pencil, Check, X } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'

export interface EditableFieldHandle {
  startEditing: () => void
  stopEditing: (commit?: boolean) => void
  focus: () => void
}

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
  onTabForward?: () => void
  onTabBackward?: () => void
}

export const EditableField = forwardRef<EditableFieldHandle, EditableFieldProps>(({
  value,
  onSave,
  label,
  placeholder,
  variant = 'body',
  color,
  className = '',
  style,
  readOnly = false,
  onTabForward,
  onTabBackward
}, ref) => {
  const { t } = useI18n()
  const defaultPlaceholder = placeholder || t('editable.placeholder')
  const [isEditing, setIsEditing] = useState(false)
  const [currentText, setCurrentText] = useState(value)
  const [isHovered, setIsHovered] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sync internal state when external value changes
  useEffect(() => {
    setCurrentText(value)
  }, [value])

  // Expose imperative handle for programmatic editing and focus control
  useImperativeHandle(ref, () => ({
    startEditing: () => {
      if (readOnly) return
      setIsEditing(true)
    },
    stopEditing: (commit = true) => {
      if (commit) {
        handleCommit()
      } else {
        handleCancel()
      }
    },
    focus: () => {
      if (isEditing && inputRef.current) {
        inputRef.current.focus()
        inputRef.current.select?.()
      } else if (containerRef.current) {
        containerRef.current.focus()
      }
    }
  }))

  // Auto-focus and select text when entering edit mode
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

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (variant !== 'multiline' && e.key === 'Enter') {
      e.preventDefault()
      handleCommit()
      setTimeout(() => containerRef.current?.focus(), 0)
    } else if (variant === 'multiline' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleCommit()
      setTimeout(() => containerRef.current?.focus(), 0)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      handleCancel()
      setTimeout(() => containerRef.current?.focus(), 0)
    } else if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (onTabBackward) {
          e.preventDefault()
          handleCommit()
          onTabBackward()
        } else {
          handleCommit()
        }
      } else {
        if (onTabForward) {
          e.preventDefault()
          handleCommit()
          onTabForward()
        } else {
          handleCommit()
        }
      }
    }
  }

  const handleDisplayKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (readOnly) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setIsEditing(true)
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

  const editLabel = label || t('editable.defaultField')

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
            onKeyDown={handleInputKeyDown}
            onBlur={handleCommit}
            aria-label={label || defaultPlaceholder}
            placeholder={defaultPlaceholder}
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
            onKeyDown={handleInputKeyDown}
            onBlur={handleCommit}
            aria-label={label || defaultPlaceholder}
            placeholder={defaultPlaceholder}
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
            tabIndex={-1}
            aria-label={t('editable.saveTooltip')}
            onMouseDown={(e) => {
              e.preventDefault()
              handleCommit()
              setTimeout(() => containerRef.current?.focus(), 0)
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
            tabIndex={-1}
            aria-label={t('editable.cancelTooltip')}
            onMouseDown={(e) => {
              e.preventDefault()
              handleCancel()
              setTimeout(() => containerRef.current?.focus(), 0)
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

  return (
    <div
      ref={containerRef}
      tabIndex={readOnly ? undefined : 0}
      role={readOnly ? undefined : 'button'}
      aria-label={label ? `${label}: ${currentText || defaultPlaceholder}` : editLabel}
      title={readOnly ? undefined : t('editable.pressToEdit').replace('{field}', editLabel)}
      onClick={() => !readOnly && setIsEditing(true)}
      onKeyDown={handleDisplayKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`spring-tactile ${className}`}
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
        outline: 'none',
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

      {!readOnly && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            color: 'var(--md-sys-color-primary)',
            opacity: isHovered ? 0.85 : 0.35,
            transition: 'opacity 0.15s ease',
            flexShrink: 0
          }}
          aria-hidden="true"
        >
          <Pencil size={12} />
        </span>
      )}
    </div>
  )
})

EditableField.displayName = 'EditableField'


