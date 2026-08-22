import React, { useState, useRef, useEffect } from 'react'
import { Camera, Upload, Link as LinkIcon, Clipboard, Check, X, Loader2 } from 'lucide-react'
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
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'clipboard'>('upload')
  const [urlInput, setUrlInput] = useState('')
  const [previewSrc, setPreviewSrc] = useState(src)
  const [isUploading, setIsUploading] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setPreviewSrc(src)
  }, [src])

  // Upload a File to Cloudflare R2
  const uploadFile = async (file: File) => {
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
        setPreviewSrc(json.data.url)
        onSave(json.data.url)
        setIsOpen(false)
      } else {
        // Fallback to local Data URL
        const reader = new FileReader()
        reader.onload = () => {
          const result = reader.result as string
          setPreviewSrc(result)
          onSave(result)
          setIsOpen(false)
        }
        reader.readAsDataURL(file)
      }
    } catch (err) {
      // Local Data URL fallback if network error
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setPreviewSrc(result)
        onSave(result)
        setIsOpen(false)
      }
      reader.readAsDataURL(file)
    } finally {
      setIsUploading(false)
    }
  }

  // Handle Clipboard Read
  const handlePasteClipboard = async () => {
    setIsUploading(true)
    setUploadError(null)
    try {
      if (navigator.clipboard?.read) {
        const clipboardItems = await navigator.clipboard.read()
        for (const item of clipboardItems) {
          const imageType = item.types.find((type) => type.startsWith('image/'))
          if (imageType) {
            const blob = await item.getType(imageType)
            const file = new File([blob], `clipboard-${Date.now()}.png`, { type: imageType })
            await uploadFile(file)
            return
          }
        }
      }

      // If text URL in clipboard
      const text = await navigator.clipboard.readText()
      if (text && (text.startsWith('http://') || text.startsWith('https://') || text.startsWith('data:image/'))) {
        setPreviewSrc(text)
        onSave(text)
        setIsOpen(false)
        return
      }

      setUploadError(t('avatar.errorNoImageClipboard'))
    } catch (err) {
      setUploadError(t('avatar.errorClipboardAccess'))
    } finally {
      setIsUploading(false)
    }
  }

  // Handle URL Apply
  const handleApplyUrl = () => {
    const trimmed = urlInput.trim()
    if (trimmed) {
      setPreviewSrc(trimmed)
      onSave(trimmed)
      setIsOpen(false)
    }
  }

  // Global Paste listener when modal is open
  useEffect(() => {
    const handleGlobalPaste = (e: ClipboardEvent) => {
      if (!isOpen) return
      const items = e.clipboardData?.items
      if (!items) return

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile()
          if (file) {
            e.preventDefault()
            uploadFile(file)
            return
          }
        }
      }
    }

    window.addEventListener('paste', handleGlobalPaste)
    return () => window.removeEventListener('paste', handleGlobalPaste)
  }, [isOpen])

  return (
    <>
      {/* Avatar Display Badge with Hover Edit Action */}
      <div
        onClick={() => setIsOpen(true)}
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
          ...style
        }}
      >
        {/* Profile Image */}
        <img
          src={previewSrc}
          alt={defaultAlt}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          onError={() => setPreviewSrc(`https://api.dicebear.com/7.x/bottts/svg?seed=${defaultAlt}`)}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2.5px solid var(--solarized-cyan)',
            backgroundColor: 'var(--solarized-base02)',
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
            backgroundColor: isHovered ? 'rgba(0, 43, 54, 0.75)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s ease',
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
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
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
          if (file) uploadFile(file)
        }}
      />

      {/* Interactive Modal Dialog for Photo Update */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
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
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="m3-container-transform"
            style={{
              width: '100%',
              maxWidth: '440px',
              backgroundColor: 'var(--solarized-base03)',
              border: '1px solid var(--caelestia-glass-border)',
              borderRadius: 'var(--md-shape-xl)',
              padding: '1.75rem',
              boxShadow: 'var(--caelestia-shadow), 0 0 30px rgba(42, 161, 152, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Camera size={20} color="var(--solarized-cyan)" />
                <h3
                  style={{
                    fontFamily: 'var(--font-casual)',
                    fontWeight: 800,
                    fontSize: '1.25rem',
                    margin: 0,
                    color: 'var(--md-sys-color-on-surface)'
                  }}
                >
                  {t('avatar.updatePhoto')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="spring-tactile"
                aria-label={t('common.close')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--md-sys-color-on-surface-variant)',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Error banner if any */}
            {uploadError && (
              <div
                style={{
                  padding: '0.6rem 0.85rem',
                  borderRadius: 'var(--md-shape-md)',
                  backgroundColor: 'var(--md-sys-color-error-container)',
                  border: '1px solid var(--md-sys-color-error)',
                  color: 'var(--md-sys-color-on-error-container)',
                  fontSize: '0.8rem'
                }}
              >
                {uploadError}
              </div>
            )}

            {/* Method Tabs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '0.35rem',
                backgroundColor: 'var(--md-sys-color-surface-container-low)',
                padding: '0.25rem',
                borderRadius: 'var(--md-shape-lg)',
                border: '1px solid var(--md-sys-color-outline-variant)'
              }}
            >
              {[
                { id: 'upload', label: t('avatar.tabUpload'), icon: Upload },
                { id: 'url', label: t('avatar.tabUrl'), icon: LinkIcon },
                { id: 'clipboard', label: t('avatar.tabClipboard'), icon: Clipboard }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id as 'upload' | 'url' | 'clipboard')}
                  className="spring-tactile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    padding: '0.5rem 0.4rem',
                    borderRadius: 'var(--md-shape-md)',
                    border: 'none',
                    backgroundColor: activeTab === id ? 'var(--md-sys-color-primary)' : 'transparent',
                    color: activeTab === id ? 'var(--md-sys-color-on-primary)' : 'var(--md-sys-color-on-surface-variant)',
                    fontSize: '0.75rem',
                    fontWeight: activeTab === id ? 700 : 500,
                    fontFamily: 'var(--font-casual)',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Tab 1: Upload to Cloudflare R2 */}
            {activeTab === 'upload' && (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const file = e.dataTransfer.files?.[0]
                  if (file) uploadFile(file)
                }}
                className="spring-tactile"
                style={{
                  border: '2px dashed var(--solarized-cyan)',
                  borderRadius: 'var(--md-shape-lg)',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: 'rgba(42, 161, 152, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                {isUploading ? (
                  <>
                    <Loader2 size={32} color="var(--solarized-cyan)" className="animate-spin" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--solarized-cyan)' }}>{t('avatar.uploading')}</span>
                  </>
                ) : (
                  <>
                    <Upload size={32} color="var(--solarized-cyan)" />
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: '0.9rem', color: 'var(--md-sys-color-on-surface)' }}>
                        {t('avatar.dropzoneTitle')}
                      </p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                        {t('avatar.dropzoneSubtitle')}
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Tab 2: Custom URL */}
            {activeTab === 'url' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <input
                  type="url"
                  placeholder={t('avatar.urlPlaceholder')}
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--md-shape-md)',
                    backgroundColor: 'var(--md-sys-color-surface-container-highest)',
                    border: '1px solid var(--md-sys-color-outline-variant)',
                    color: 'var(--md-sys-color-on-surface)',
                    fontFamily: 'var(--font-casual)',
                    fontSize: '0.875rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  disabled={!urlInput.trim()}
                  className="spring-tactile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.6rem 1rem',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'var(--md-sys-color-primary)',
                    color: 'var(--md-sys-color-on-primary)',
                    border: 'none',
                    fontWeight: 700,
                    fontFamily: 'var(--font-casual)',
                    cursor: urlInput.trim() ? 'pointer' : 'not-allowed',
                    opacity: urlInput.trim() ? 1 : 0.6
                  }}
                >
                  <Check size={16} />
                  <span>{t('avatar.applyUrl')}</span>
                </button>
              </div>
            )}

            {/* Tab 3: Paste from Clipboard */}
            {activeTab === 'clipboard' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--md-sys-color-on-surface-variant)', lineHeight: 1.5 }}>
                  {t('avatar.clipboardInstructions')}
                </p>
                <button
                  type="button"
                  onClick={handlePasteClipboard}
                  disabled={isUploading}
                  className="spring-tactile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--md-shape-full)',
                    backgroundColor: 'var(--solarized-magenta)',
                    color: 'var(--solarized-base3)',
                    border: 'none',
                    fontWeight: 700,
                    fontFamily: 'var(--font-casual)',
                    cursor: 'pointer',
                    boxShadow: '0 0 16px rgba(211, 54, 130, 0.4)'
                  }}
                >
                  {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Clipboard size={16} />}
                  <span>{t('avatar.pasteButton')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
