import React, {
  useState,
  useRef,
  useCallback,
  type ReactNode,
  type ChangeEvent,
  type ClipboardEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { cx } from "styled-system/css";
import { avatar, type AvatarVariantProps } from "styled-system/recipes";
import { Icon } from "~/components/atoms/Icon";

export type AvatarShape = NonNullable<AvatarVariantProps["shape"]>;
export type AvatarSize = NonNullable<AvatarVariantProps["size"]>;

export interface AvatarProps extends AvatarVariantProps {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  isGhost?: boolean;
  hasFramingGuides?: boolean;
  editable?: boolean;
  onImageChange?: (newSrc: string) => void;
  onReset?: () => void;
  defaultSrc?: string;
  className?: string;
  "data-testid"?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  fallback,
  shape = "rounded",
  size = "md",
  isGhost = false,
  hasFramingGuides = false,
  editable = false,
  onImageChange,
  onReset,
  defaultSrc = "",
  className,
  "data-testid": dataTestId = "avatar",
}) => {
  const { t } = useTranslation(["common", "auth"]);
  const [currentSrc, setCurrentSrc] = useState(src || defaultSrc);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const slots = avatar({ shape, size });
  const resolvedAlt =
    alt || t("card.avatarAlt", "Biometric Identification Portrait");

  const handleUpdate = useCallback(
    (newSrc: string) => {
      setCurrentSrc(newSrc);
      onImageChange?.(newSrc);
      setIsEditorOpen(false);
      setUrlInput("");
    },
    [onImageChange],
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          handleUpdate(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              handleUpdate(reader.result);
            }
          };
          reader.readAsDataURL(blob);
          return;
        }
      }
    }
  };

  const handleReset = () => {
    setCurrentSrc(defaultSrc);
    onReset?.();
    setIsEditorOpen(false);
  };

  const isIdCardFormat = shape === "id-photo" || size === "cnie";

  const renderAvatarGraphic = () => {
    if (currentSrc) {
      return (
        <img
          data-testid="avatar-image"
          src={currentSrc}
          alt={resolvedAlt}
          className={slots.image}
          loading="eager"
        />
      );
    }
    if (fallback) {
      return <div className={slots.fallback}>{fallback}</div>;
    }
    return (
      <div className={slots.fallback}>
        <Icon name="User" className="w-1/2 h-1/2" />
        {isIdCardFormat && (
          <span className="text-[8px] font-mono tracking-tighter uppercase mt-1 opacity-70 text-center leading-none">
            {t("card.icaoStandardBadge", "ICAO 9303")}
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      className="relative inline-block"
      data-testid={`${dataTestId}-container`}
    >
      <div
        data-testid={dataTestId}
        data-shape={shape}
        data-size={size}
        className={cx(
          slots.root,
          isGhost &&
            "opacity-35 grayscale contrast-125 mix-blend-multiply dark:mix-blend-screen",
          className,
        )}
      >
        {renderAvatarGraphic()}

        {/* Biometric Framing Corner Guides */}
        {hasFramingGuides && (
          <div
            data-testid="biometric-guides"
            className="absolute inset-0 pointer-events-none border border-dashed border-[var(--colors-accent-default)]/40 p-1 flex flex-col justify-between"
          >
            <div className="flex justify-between w-full">
              <span className="w-1.5 h-1.5 border-t border-l border-[var(--colors-accent-default)]" />
              <span className="w-1.5 h-1.5 border-t border-r border-[var(--colors-accent-default)]" />
            </div>
            <div className="flex justify-between w-full">
              <span className="w-1.5 h-1.5 border-b border-l border-[var(--colors-accent-default)]" />
              <span className="w-1.5 h-1.5 border-b border-r border-[var(--colors-accent-default)]" />
            </div>
          </div>
        )}

        {/* Editable Hover Trigger Overlay */}
        {editable && (
          <button
            type="button"
            data-testid="avatar-edit-trigger"
            onClick={() => setIsEditorOpen(true)}
            className="absolute inset-0 bg-black/50 text-white opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 cursor-pointer"
            aria-label="Edit Avatar Photo"
          >
            <Icon name="Camera" size={size === "sm" ? "sm" : "md"} />
          </button>
        )}
      </div>

      {/* Multi-Source Image Editor Modal / Popover */}
      {editable && isEditorOpen && (
        <div
          data-testid="avatar-editor-modal"
          onPaste={handlePaste}
          tabIndex={0}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[var(--colors-bg-surface)] border border-[var(--colors-border-default)] p-5 shadow-2xl flex flex-col gap-4 text-[var(--colors-fg-default)] animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm tracking-wide uppercase font-mono">
                {t("card.editPhoto", "Update Photo")}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="p-1 hover:opacity-80 rounded-md text-[var(--colors-fg-muted)]"
                aria-label="Close"
              >
                <Icon name="X" size="sm" />
              </button>
            </div>

            {/* Source 1: Direct URL Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium flex items-center gap-1">
                <Icon name="Link" size="xs" />
                <span>{t("card.imageUrl", "Image URL")}</span>
              </label>
              <div className="flex gap-2">
                <input
                  data-testid="avatar-url-input"
                  type="url"
                  placeholder="https://..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[var(--colors-border-default)] bg-[var(--colors-bg-canvas)] font-mono outline-none focus:ring-1 focus:ring-[var(--colors-accent-default)]"
                />
                <button
                  type="button"
                  data-testid="avatar-url-submit"
                  disabled={!urlInput}
                  onClick={() => urlInput && handleUpdate(urlInput)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--colors-accent-default)] text-white disabled:opacity-50"
                >
                  {t("common.apply", "Apply")}
                </button>
              </div>
            </div>

            {/* Source 2: File Browse or Clipboard Paste */}
            <div
              data-testid="avatar-dropzone"
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[var(--colors-accent-default)]/60 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[var(--colors-accent-default)]/5 transition-colors text-center"
            >
              <input
                ref={fileInputRef}
                data-testid="avatar-file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex items-center gap-3 text-[var(--colors-accent-default)]">
                <Icon name="Upload" size="lg" />
                <Icon name="Clipboard" size="lg" />
              </div>
              <span className="text-xs font-medium">
                {t(
                  "card.browseOrPaste",
                  "Browse file or press Ctrl+V to paste",
                )}
              </span>
              <span className="text-[10px] opacity-60">
                {t("card.supportedFormats", "PNG, JPG, WebP, SVG")}
              </span>
            </div>

            {/* Action Bar with Reset Button */}
            <div className="flex items-center justify-between pt-2 border-t border-[var(--colors-border-default)]">
              <button
                type="button"
                data-testid="avatar-reset-btn"
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--colors-status-error-fg)] hover:bg-[var(--colors-status-error-bg)] flex items-center gap-1.5 transition-colors"
              >
                <Icon name="RotateCcw" size="xs" />
                <span>{t("common.reset", "Reset")}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--colors-bg-canvas)] hover:opacity-80"
              >
                {t("common.cancel", "Cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

Avatar.displayName = "Avatar";

export const CardAvatar = Avatar;
