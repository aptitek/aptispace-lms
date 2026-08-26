import React, {
  useState,
  useRef,
  useCallback,
  type ReactNode,
  type ChangeEvent,
  type ClipboardEvent,
} from "react";
import { useTranslation } from "react-i18next";
import {
  User,
  Camera,
  Upload,
  Link,
  Clipboard,
  RotateCcw,
  X,
} from "lucide-react";
import { css, cx } from "styled-system/css";

export type AvatarShape =
  | "circle"
  | "square"
  | "rounded"
  | "squircle"
  | "hexagon"
  | "clover"
  | "burst"
  | "diamond"
  | "pentagon"
  | "pill"
  | "id-photo";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "cnie";

export interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  shape?: AvatarShape;
  size?: AvatarSize;
  isGhost?: boolean;
  hasFramingGuides?: boolean;
  editable?: boolean;
  onImageChange?: (newSrc: string) => void;
  onReset?: () => void;
  defaultSrc?: string;
  className?: string;
  "data-testid"?: string;
}

const shapeClipMap: Record<AvatarShape, string> = {
  circle: css({ borderRadius: "full" }),
  square: css({ borderRadius: "none" }),
  rounded: css({ borderRadius: "xl" }),
  squircle: css({ borderRadius: "2xl" }),
  pill: css({ borderRadius: "full", aspectRatio: "3/4" }),
  "id-photo": css({ borderRadius: "md", aspectRatio: "3/4" }),
  hexagon: css({
    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
  }),
  clover: css({
    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
  }),
  burst: css({
    clipPath:
      "polygon(50% 0%, 65% 15%, 85% 15%, 85% 35%, 100% 50%, 85% 65%, 85% 85%, 65% 85%, 50% 100%, 35% 85%, 15% 85%, 15% 65%, 0% 50%, 15% 35%, 15% 15%, 35% 15%)",
  }),
  diamond: css({
    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
  }),
  pentagon: css({
    clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
  }),
};

const sizeMap: Record<AvatarSize, string> = {
  xs: css({ width: "6", height: "6", fontSize: "10px" }),
  sm: css({ width: "8", height: "8", fontSize: "xs" }),
  md: css({ width: "12", height: "12", fontSize: "sm" }),
  lg: css({ width: "16", height: "16", fontSize: "base" }),
  xl: css({ width: "24", height: "24", fontSize: "lg" }),
  cnie: css({ width: "20", height: "26", sm: { width: "24", height: "32" } }),
};

const CAMERA_ICON_SM = 14;
const CAMERA_ICON_MD = 18;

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
  const cameraIconSize = size === "sm" ? CAMERA_ICON_SM : CAMERA_ICON_MD;

  const renderAvatarGraphic = () => {
    if (currentSrc) {
      return (
        <img
          data-testid="avatar-image"
          src={currentSrc}
          alt={resolvedAlt}
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      );
    }
    if (fallback) {
      return fallback;
    }
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-2 text-[var(--solarized-text)] opacity-70">
        <User className="w-1/2 h-1/2" aria-hidden="true" />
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
          "relative overflow-hidden bg-[var(--solarized-bg-highlight)] border border-[var(--solarized-border)] flex items-center justify-center select-none shadow-inner transition-transform",
          shapeClipMap[shape],
          sizeMap[size],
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
            className="absolute inset-0 pointer-events-none border border-dashed border-[var(--solarized-cyan)]/40 p-1 flex flex-col justify-between"
          >
            <div className="flex justify-between w-full">
              <span className="w-1.5 h-1.5 border-t border-l border-[var(--solarized-cyan)]" />
              <span className="w-1.5 h-1.5 border-t border-r border-[var(--solarized-cyan)]" />
            </div>
            <div className="flex justify-between w-full">
              <span className="w-1.5 h-1.5 border-b border-l border-[var(--solarized-cyan)]" />
              <span className="w-1.5 h-1.5 border-b border-r border-[var(--solarized-cyan)]" />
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
            <Camera size={cameraIconSize} />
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
          <div className="w-full max-w-sm rounded-2xl bg-[var(--solarized-base3)] dark:bg-[var(--solarized-base03)] border border-[var(--solarized-base1)] dark:border-[var(--solarized-base01)] p-5 shadow-2xl flex flex-col gap-4 text-[var(--solarized-base00)] dark:text-[var(--solarized-base0)] animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm tracking-wide uppercase font-mono">
                {t("card.editPhoto", "Update Photo")}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="p-1 hover:opacity-80 rounded-md text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)]"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Source 1: Direct URL Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium flex items-center gap-1">
                <Link size={12} />
                <span>{t("card.imageUrl", "Image URL")}</span>
              </label>
              <div className="flex gap-2">
                <input
                  data-testid="avatar-url-input"
                  type="url"
                  placeholder="https://..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[var(--solarized-base1)] dark:border-[var(--solarized-base01)] bg-[var(--solarized-base2)] dark:bg-[var(--solarized-base02)] font-mono outline-none focus:ring-1 focus:ring-[var(--solarized-cyan)]"
                />
                <button
                  type="button"
                  data-testid="avatar-url-submit"
                  disabled={!urlInput}
                  onClick={() => urlInput && handleUpdate(urlInput)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--solarized-cyan)] text-white disabled:opacity-50"
                >
                  {t("common.apply", "Apply")}
                </button>
              </div>
            </div>

            {/* Source 2: File Browse or Clipboard Paste */}
            <div
              data-testid="avatar-dropzone"
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[var(--solarized-cyan)]/60 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[var(--solarized-cyan)]/5 transition-colors text-center"
            >
              <input
                ref={fileInputRef}
                data-testid="avatar-file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex items-center gap-3 text-[var(--solarized-cyan)]">
                <Upload size={20} />
                <Clipboard size={20} />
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
            <div className="flex items-center justify-between pt-2 border-t border-[var(--solarized-base2)] dark:border-[var(--solarized-base02)]">
              <button
                type="button"
                data-testid="avatar-reset-btn"
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--solarized-red)] hover:bg-[var(--solarized-red)]/10 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw size={12} />
                <span>{t("common.reset", "Reset")}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--solarized-base2)] dark:bg-[var(--solarized-base02)] hover:opacity-80"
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
