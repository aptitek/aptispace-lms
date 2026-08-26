import React, {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type KeyboardEvent,
  type LabelHTMLAttributes,
} from "react";
import { Check, X, Pencil, AlertCircle } from "lucide-react";
import { css, cx } from "styled-system/css";

export type LabelSize = "xs" | "sm" | "md" | "lg";
export type LabelVariant = "default" | "mono" | "scifi" | "glass";

export interface LabelProps extends Omit<
  LabelHTMLAttributes<HTMLLabelElement>,
  "onChange"
> {
  children?: ReactNode;
  value?: string;
  isEditable?: boolean;
  onSave?: (newValue: string) => void;
  onChange?: (value: string) => void;
  helperText?: ReactNode;
  errorText?: ReactNode;
  required?: boolean;
  requiredIndicator?: ReactNode;
  badge?: ReactNode;
  icon?: ReactNode;
  variant?: LabelVariant;
  size?: LabelSize;
  editTrigger?: "click" | "double-click" | "icon";
  className?: string;
  "data-testid"?: string;
}

const sizeClassMap: Record<LabelSize, string> = {
  xs: css({ fontSize: "xs", lineHeight: "tight" }),
  sm: css({ fontSize: "sm", lineHeight: "normal" }),
  md: css({ fontSize: "md", lineHeight: "normal" }),
  lg: css({ fontSize: "lg", lineHeight: "normal" }),
};

const variantStyleMap: Record<LabelVariant, string> = {
  default: css({
    fontFamily: "var(--font-casual)",
    color: "fg.default",
  }),
  mono: css({
    fontFamily: "var(--font-mono)",
    letterSpacing: "wider",
    color: "fg.emphasized",
  }),
  scifi: css({
    fontFamily: "var(--font-mono)",
    textTransform: "uppercase",
    letterSpacing: "widest",
    color: "accent.default",
  }),
  glass: css({
    fontFamily: "var(--font-casual)",
    color: "fg.emphasized",
  }),
};

function resolveInitialText(value?: string, children?: ReactNode): string {
  if (typeof value === "string") return value;
  if (typeof children === "string") return children;
  return "";
}

export const Label: React.FC<LabelProps> = ({
  children,
  value,
  isEditable = false,
  onSave,
  onChange,
  helperText,
  errorText,
  required = false,
  requiredIndicator = "★",
  badge,
  icon,
  variant = "default",
  size = "sm",
  editTrigger = "click",
  className,
  "data-testid": dataTestId = "label",
  ...props
}) => {
  const initialText = resolveInitialText(value, children);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(initialText);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof value === "string") {
      setDraft(value);
    }
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleStartEdit = () => {
    if (!isEditable) return;
    setDraft(resolveInitialText(value, children));
    setEditing(true);
  };

  const handleSave = () => {
    setEditing(false);
    onSave?.(draft);
  };

  const handleCancel = () => {
    setEditing(false);
    setDraft(initialText);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
  };

  const displayContent = typeof value === "string" ? value : children;

  return (
    <div
      className="flex flex-col gap-1 w-full"
      data-testid={`${dataTestId}-wrapper`}
    >
      <div className="inline-flex items-center gap-1.5 flex-wrap">
        {icon && (
          <span className="shrink-0 inline-flex items-center text-current">
            {icon}
          </span>
        )}

        {editing ? (
          <div className="inline-flex items-center gap-1">
            <input
              ref={inputRef}
              data-testid={`${dataTestId}-edit-input`}
              type="text"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                onChange?.(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className={cx(
                css({
                  px: "1.5",
                  py: "0.5",
                  borderRadius: "sm",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "border.focus",
                  bg: "bg.surface",
                  color: "fg.default",
                  outline: "none",
                  fontFamily: "var(--font-mono)",
                }),
                sizeClassMap[size],
              )}
            />
            <button
              type="button"
              data-testid={`${dataTestId}-save-btn`}
              onClick={handleSave}
              className={cx(
                "p-0.5 hover:opacity-80 transition-opacity",
                css({ color: "status.success.fg" }),
              )}
              aria-label="Save label"
            >
              <Check size={14} />
            </button>
            <button
              type="button"
              data-testid={`${dataTestId}-cancel-btn`}
              onClick={handleCancel}
              className={cx(
                "p-0.5 hover:opacity-80 transition-opacity",
                css({ color: "status.error.fg" }),
              )}
              aria-label="Cancel edit"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <label
            data-testid={dataTestId}
            onClick={
              editTrigger === "click" && isEditable
                ? handleStartEdit
                : undefined
            }
            onDoubleClick={
              editTrigger === "double-click" && isEditable
                ? handleStartEdit
                : undefined
            }
            className={cx(
              "inline-flex items-center gap-1 font-semibold select-none transition-colors",
              sizeClassMap[size],
              variantStyleMap[variant],
              isEditable &&
                cx(
                  "cursor-pointer group inline-flex items-center gap-1.5",
                  css({ _hover: { color: "accent.default" } }),
                ),
              className,
            )}
            {...props}
          >
            <span>{displayContent}</span>
            {required && (
              <span
                data-testid="required-indicator"
                className={cx(
                  "font-bold text-xs",
                  css({ color: "status.error.fg" }),
                )}
                aria-hidden="true"
              >
                {requiredIndicator}
              </span>
            )}
            {isEditable && (
              <Pencil
                size={12}
                className={cx(
                  "opacity-0 group-hover:opacity-80 transition-opacity shrink-0",
                  css({ color: "accent.default" }),
                )}
                aria-hidden="true"
              />
            )}
          </label>
        )}

        {badge && <span className="inline-flex shrink-0">{badge}</span>}
      </div>

      {errorText && (
        <div
          data-testid="label-error-text"
          role="alert"
          className={cx(
            "inline-flex items-center gap-1 text-xs font-medium",
            css({ color: "status.error.fg" }),
          )}
        >
          <AlertCircle size={12} className="shrink-0" aria-hidden="true" />
          <span>{errorText}</span>
        </div>
      )}
      {!errorText && helperText && (
        <div
          data-testid="label-helper-text"
          className={cx("text-xs opacity-80", css({ color: "fg.muted" }))}
        >
          {helperText}
        </div>
      )}
    </div>
  );
};

Label.displayName = "Label";

function resolveHelperVariantClass(
  variant?: "default" | "error" | "success",
): string {
  if (variant === "error") return css({ color: "status.error.fg" });
  if (variant === "success") return css({ color: "status.success.fg" });
  return css({ color: "fg.muted", opacity: "0.8" });
}

export const FieldLabel = Label;
export const FieldHelperText: React.FC<{
  children?: ReactNode;
  variant?: "default" | "error" | "success";
  className?: string;
}> = ({ children, variant = "default", className = "" }) => (
  <div
    className={cx(
      css({ fontSize: "xs" }),
      resolveHelperVariantClass(variant),
      className,
    )}
  >
    {children}
  </div>
);
