import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Camera, Upload, Sparkles, RotateCcw, Check, X, Loader2, Image as ImageIcon } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'
import type { ApiResponse } from '../../../shared/types'

export interface EditableAvatarProps {
  src: string
  onSave: (newUrl: string) => void
  size?: number
  alt?: string
  className?: string
  style?: React.CSSProperties
}

export const EditableAvatar: React.FC<EditableAvatarProps> = ({
  src,
  onSave,
  size = 76,
  alt,
  className = '',
  style
}) => {
  const { t } = useI18n()
  const defaultAlt = alt || t('avatar.alt')
  const [isOpen, setIsOpen] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [rawInput, setRawInput] = useState('')
  const [candidateSrc, setCandidateSrc] = useState(src)
  const [isUploading, setIsUploading] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [sourceType, setSourceType] = useState<'original' | 'file' | 'pasted' | 'url' | 'preset'>('original')

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)
  // Track R2 uploaded URLs during the active modal session for automatic cleanup
  const sessionUploadedUrls = useRef<Set<string>>(new Set())

  // Sync external src change
  useEffect(() => {
    setCandidateSrc(src)
    setSourceType('original')
  }, [src])

  // Helper to delete an orphaned/reverted file from Cloudflare R2
  const deleteR2File = useCallback(async (url: string) => {
    if (!url || !url.startsWith('/api/storage/file/')) return
    try {
      await fetch('/api/storage/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })
    } catch {
      // Best-effort cleanup
    }
  }, [])

  // Cleanup all uncommitted session uploads
  const cleanupUncommittedUploads = useCallback((keepUrl?: string) => {
    sessionUploadedUrls.current.forEach((url) => {
      if (url !== keepUrl) {
        deleteR2File(url)
      }
    })
    sessionUploadedUrls.current.clear()
  }, [deleteR2File])

  // Upload a File to Cloudflare R2 or Fallback to Data URL
  const processImageFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError(t('avatar.errorInvalidImage'))
      return
    }

    setIsUploading(true)
    setUploadError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        body: formData
      })

      const json = (await response.json()) as ApiResponse<{ url: string }>
      if (json.success && json.data?.url) {
        const uploadedUrl = json.data.url
        sessionUploadedUrls.current.add(uploadedUrl)
        setCandidateSrc(uploadedUrl)
        setSourceType('file')
        setRawInput('')
      } else {
        // Fallback to local Data URL
        const reader = new FileReader()
        reader.onload = () => {
          const result = reader.result as string
          setCandidateSrc(result)
          setSourceType('file')
          setRawInput('')
        }
        reader.readAsDataURL(file)
      }
    } catch {
      // Local Data URL fallback if network error
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setCandidateSrc(result)
        setSourceType('file')
        setRawInput('')
      }
      reader.readAsDataURL(file)
    } finally {
      setIsUploading(false)
    }
  }, [t])

  // Process text input (URLs, Data URIs, paths)
  const handleProcessTextInput = useCallback((text: string) => {
    const trimmed = text.trim()
    setRawInput(trimmed)
    setUploadError(null)

    if (!trimmed) return

    if (
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://') ||
      trimmed.startsWith('data:image/') ||
      trimmed.startsWith('/') ||
      trimmed.startsWith('./')
    ) {
      setCandidateSrc(trimmed)
      setSourceType(trimmed.startsWith('data:image/') ? 'pasted' : 'url')
    }
  }, [])

  // Universal Paste Handler (works for images, URLs, or plain text)
  const handleUniversalPaste = useCallback((e: React.ClipboardEvent | ClipboardEvent) => {
    const items = e.clipboardData?.items
    if (!items) return

    // 1. Check for raw image blob in clipboard (screenshots, copied images)
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const file = items[i].getAsFile()
        if (file) {
          e.preventDefault()
          processImageFile(file)
          return
        }
      }
    }

    // 2. Check for pasted text (URL or Data URI)
    const pastedText = e.clipboardData?.getData('text')
    if (pastedText) {
      const trimmed = pastedText.trim()
      if (
        trimmed.startsWith('http://') ||
        trimmed.startsWith('https://') ||
        trimmed.startsWith('data:image/') ||
        trimmed.startsWith('/')
      ) {
        e.preventDefault()
        setCandidateSrc(trimmed)
        setRawInput(trimmed)
        setSourceType('pasted')
      }
    }
  }, [processImageFile])

  // Handle modal close with R2 storage cleanup of unsaved uploads
  const handleClose = useCallback(() => {
    cleanupUncommittedUploads()
    setIsOpen(false)
  }, [cleanupUncommittedUploads])

  // Global Paste & Keyboard Escape listeners when modal is open
  useEffect(() => {
    if (!isOpen) return

    const handleWindowPaste = (e: ClipboardEvent) => {
      handleUniversalPaste(e)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('paste', handleWindowPaste)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('paste', handleWindowPaste)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleUniversalPaste, handleClose])

  // Generate Random Avatar
  const handleRandomize = () => {
    const seeds = ['Nova', 'Orion', 'Lyra', 'Astra', 'Solaris', 'Vanguard', 'Cosmo', 'Helios', 'Echo', 'Phoenix']
    const randomSeed = `${seeds[Math.floor(Math.random() * seeds.length)]}-${Math.floor(Math.random() * 9999)}`
    const newAvatar = `https://api.dicebear.com/7.x/bottts/svg?seed=${randomSeed}`
    setCandidateSrc(newAvatar)
    setRawInput(newAvatar)
    setSourceType('preset')
    setUploadError(null)
  }

  // Reset to initial avatar & delete temporary session uploads from R2
  const handleReset = () => {
    cleanupUncommittedUploads()
    setCandidateSrc(src)
    setRawInput('')
    setSourceType('original')
    setUploadError(null)
  }

  // Final Confirmation / Save
  const handleConfirm = () => {
    const finalUrl = rawInput.trim() || candidateSrc

    // If new finalUrl is different from previous src, delete previous src from R2 if it was an uploaded file
    if (src && src !== finalUrl && src.startsWith('/api/storage/file/')) {
      deleteR2File(src)
    }

    // Clean up any other temporary uploads during this session except the final one
    cleanupUncommittedUploads(finalUrl)

    onSave(finalUrl)
    setIsOpen(false)
  }

  return (
    <>
      {/* Avatar Display Badge with Hover Edit Action */}
      <div
        tabIndex={0}
        role="button"
        aria-label={t('avatar.tooltip')}
        onClick={() => {
          setIsOpen(true)
          setCandidateSrc(src)
          setRawInput('')
          setUploadError(null)
          sessionUploadedUrls.current.clear()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen(true)
            setCandidateSrc(src)
            setRawInput('')
            setUploadError(null)
            sessionUploadedUrls.current.clear()
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`spring-tactile ${className}`}
        title={t('avatar.tooltip')}
        style={{
          position: 'relative',
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          cursor: 'pointer',
          flexShrink: 0,
          boxShadow: '0 0 16px rgba(42, 161, 152, 0.35)',
          outline: 'none',
          ...style
        }}
      >
        {/* Profile Image */}
        <img
          src={src}
          alt={defaultAlt}
          referrerPolicy="no-referrer"
          onError={() => {
            // Dicebear SVG fallback on error
          }}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2.5px solid var(--solarized-cyan)',
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
            display: 'block'
          }}
        />

        {/* Hover Camera Overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: '50%',
            backgroundColor: isHovered ? 'var(--caelestia-modal-backdrop)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color var(--md-duration-short) var(--md-sys-motion-easing-standard)',
            opacity: isHovered ? 1 : 0
          }}
        >
          <div
            style={{
              padding: '0.4rem',
              borderRadius: '50%',
              backgroundColor: 'var(--md-sys-color-primary)',
              color: 'var(--md-sys-color-on-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0, 20, 26, 0.3)'
            }}
          >
            <Camera size={16} />
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) processImageFile(file)
        }}
      />

      {/* Modern Unified Smart Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="avatar-dialog-title"
          onClick={handleClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--caelestia-modal-backdrop)',
            backdropFilter: 'var(--caelestia-blur)',
            WebkitBackdropFilter: 'var(--caelestia-blur)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-4)',
            boxSizing: 'border-box'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="m3-container-transform"
            style={{
              width: '100%',
              maxWidth: '460px',
              backgroundColor: 'var(--md-sys-color-surface-container-high)',
              border: '1px solid var(--caelestia-glass-border)',
              borderRadius: 'var(--md-shape-xl)',
              padding: 'var(--space-6)',
              boxShadow: 'var(--caelestia-shadow), var(--caelestia-glow)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-4)',
              boxSizing: 'border-box',
              overflow: 'hidden'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', minWidth: 0 }}>
                <Camera size={20} color="var(--solarized-cyan)" style={{ flexShrink: 0 }} />
                <h3
                  id="avatar-dialog-title"
                  style={{
                    fontFamily: 'var(--font-casual)',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    margin: 0,
                    color: 'var(--solarized-cyan)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {t('avatar.updatePhoto')}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="spring-tactile"
                aria-label={t('common.close')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--md-sys-color-on-surface-variant)',
                  cursor: 'pointer',
                  padding: 'var(--space-1)',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 'var(--md-shape-full)',
                  flexShrink: 0
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Live Interactive Avatar Preview Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--md-shape-lg)',
                backgroundColor: 'var(--md-sys-color-surface-container-low)',
                border: '1px solid var(--md-sys-color-outline-variant)',
                minWidth: 0,
                boxSizing: 'border-box'
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  flexShrink: 0,
                  boxShadow: '0 0 12px rgba(42, 161, 152, 0.3)'
                }}
              >
                <img
                  src={candidateSrc}
                  alt={defaultAlt}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    setCandidateSrc(`https://api.dicebear.com/7.x/bottts/svg?seed=fallback`)
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--solarized-cyan)',
                    backgroundColor: 'var(--md-sys-color-surface-container-high)'
                  }}
                />
                {isUploading && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      borderRadius: '50%',
                      backgroundColor: 'var(--caelestia-modal-backdrop)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Loader2 size={18} color="var(--solarized-cyan)" className="animate-spin" />
                  </div>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      fontWeight: 700,
                      color: 'var(--solarized-cyan)',
                      fontFamily: 'var(--font-casual)'
                    }}
                  >
                    {sourceType === 'file'
                      ? t('avatar.tabUpload')
                      : sourceType === 'pasted'
                        ? t('avatar.tabClipboard')
                        : sourceType === 'preset'
                          ? t('avatar.randomize')
                          : sourceType === 'url'
                            ? t('avatar.tabUrl')
                            : defaultAlt}
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.75rem',
                    color: 'var(--md-sys-color-on-surface-variant)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {rawInput || candidateSrc}
                </p>
              </div>

              {candidateSrc !== src && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="spring-tactile"
                  title={t('avatar.reset')}
                  style={{
                    background: 'none',
                    border: '1px solid var(--md-sys-color-outline-variant)',
                    borderRadius: 'var(--md-shape-full)',
                    color: 'var(--md-sys-color-on-surface-variant)',
                    cursor: 'pointer',
                    padding: '0.3rem 0.55rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-casual)',
                    flexShrink: 0
                  }}
                >
                  <RotateCcw size={11} />
                  <span>{t('avatar.reset')}</span>
                </button>
              )}
            </div>

            {/* Error Banner */}
            {uploadError && (
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--md-shape-md)',
                  backgroundColor: 'var(--md-sys-color-error-container)',
                  border: '1px solid var(--md-sys-color-error)',
                  color: 'var(--md-sys-color-on-error-container)',
                  fontSize: '0.75rem'
                }}
              >
                {uploadError}
              </div>
            )}

            {/* Unified Smart Drop & Paste Area */}
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragOver(true)
              }}
              onDragLeave={(e) => {
                e.preventDefault()
                setIsDragOver(false)
              }}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragOver(false)
                const file = e.dataTransfer.files?.[0]
                if (file) {
                  processImageFile(file)
                } else {
                  const text = e.dataTransfer.getData('text')
                  if (text) handleProcessTextInput(text)
                }
              }}
              style={{
                position: 'relative',
                border: isDragOver ? '2px dashed var(--solarized-magenta)' : '2px dashed var(--solarized-cyan)',
                borderRadius: 'var(--md-shape-lg)',
                backgroundColor: isDragOver
                  ? 'var(--activity-eval-bg)'
                  : 'var(--md-sys-color-surface-container-highest)',
                padding: 'var(--space-3) var(--space-4)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                transition: 'all var(--md-duration-short) var(--md-sys-motion-easing-standard)',
                boxShadow: isDragOver ? 'var(--caelestia-glow)' : 'none',
                boxSizing: 'border-box'
              }}
            >
              {/* Drop / Paste Prompt Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', minWidth: 0 }}>
                  <Upload size={14} color="var(--solarized-cyan)" style={{ flexShrink: 0 }} />
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--solarized-cyan)',
                      fontFamily: 'var(--font-casual)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {t('avatar.smartDropzoneTitle')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="spring-tactile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-1)',
                    padding: 'var(--space-1) var(--space-2)',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'var(--activity-atom-bg)',
                    border: '1px solid var(--solarized-cyan)',
                    color: 'var(--solarized-cyan)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-casual)',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  <ImageIcon size={12} />
                  <span>{t('avatar.browseFiles')}</span>
                </button>
              </div>

              {/* Smart Multimodal Textarea / Direct Paste Target */}
              <textarea
                ref={inputRef}
                rows={2}
                value={rawInput}
                onChange={(e) => handleProcessTextInput(e.target.value)}
                onPaste={handleUniversalPaste}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleConfirm()
                  }
                }}
                placeholder={t('avatar.pastePlaceholder')}
                style={{
                  width: '100%',
                  padding: 'var(--space-2) var(--space-3)',
                  borderRadius: 'var(--md-shape-md)',
                  backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                  border: '1px solid var(--md-sys-color-outline-variant)',
                  color: 'var(--solarized-cyan)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  resize: 'none',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />

              {/* Instructions and Format hints */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.68rem',
                  color: 'var(--solarized-cyan)',
                  opacity: 0.8
                }}
              >
                <span>{t('avatar.supportedFormats')}</span>
                <span>Ctrl + V</span>
              </div>
            </div>

            {/* Quick Generator Toolbar & Footer Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-2)',
                flexWrap: 'wrap',
                paddingTop: 'var(--space-1)'
              }}
            >
              <button
                type="button"
                onClick={handleRandomize}
                className="spring-tactile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-1)',
                  padding: 'var(--space-2) var(--space-3)',
                  borderRadius: 'var(--md-shape-full)',
                  backgroundColor: 'var(--activity-eval-bg)',
                  border: '1px solid var(--solarized-magenta)',
                  color: 'var(--solarized-magenta)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-casual)',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                <Sparkles size={14} />
                <span>{t('avatar.randomize')}</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginLeft: 'auto', flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={handleClose}
                  className="spring-tactile"
                  style={{
                    padding: 'var(--space-2) var(--space-4)',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'transparent',
                    border: '1px solid var(--md-sys-color-outline-variant)',
                    color: 'var(--md-sys-color-on-surface-variant)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-casual)',
                    cursor: 'pointer'
                  }}
                >
                  {t('common.cancel')}
                </button>

                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isUploading}
                  className="spring-tactile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-1)',
                    padding: 'var(--space-2) var(--space-4)',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'var(--md-sys-color-primary)',
                    color: 'var(--md-sys-color-on-primary)',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-casual)',
                    cursor: 'pointer',
                    boxShadow: 'var(--caelestia-glow)'
                  }}
                >
                  {isUploading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Check size={14} />
                  )}
                  <span>{t('common.save')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


