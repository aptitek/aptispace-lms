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
  xs: css({ fontSize: "10px", lineHeight: "tight" }),
  sm: css({ fontSize: "xs", lineHeight: "normal" }),
  md: css({ fontSize: "sm", lineHeight: "normal" }),
  lg: css({ fontSize: "base", lineHeight: "normal" }),
};

const variantStyleMap: Record<LabelVariant, string> = {
  default: css({
    fontFamily: "var(--font-casual)",
    color: "solarized.text",
  }),
  mono: css({
    fontFamily: "var(--font-mono)",
    letterSpacing: "wider",
    color: "solarized.textEmphasized",
  }),
  scifi: css({
    fontFamily: "var(--font-mono)",
    textTransform: "uppercase",
    letterSpacing: "widest",
    color: "solarized.cyan",
  }),
  glass: css({
    fontFamily: "var(--font-casual)",
    color: "solarized.textEmphasized",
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
                "px-1.5 py-0.5 rounded border border-[var(--solarized-cyan)] bg-[var(--solarized-base2)] dark:bg-[var(--solarized-base02)] text-[var(--solarized-base00)] dark:text-[var(--solarized-base0)] outline-none focus:ring-1 focus:ring-[var(--solarized-cyan)] font-mono",
                sizeClassMap[size],
              )}
            />
            <button
              type="button"
              data-testid={`${dataTestId}-save-btn`}
              onClick={handleSave}
              className="p-0.5 text-[var(--solarized-green)] hover:opacity-80 transition-opacity"
              aria-label="Save label"
            >
              <Check size={14} />
            </button>
            <button
              type="button"
              data-testid={`${dataTestId}-cancel-btn`}
              onClick={handleCancel}
              className="p-0.5 text-[var(--solarized-red)] hover:opacity-80 transition-opacity"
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
                "cursor-pointer hover:text-[var(--solarized-cyan)] group inline-flex items-center gap-1.5",
              className,
            )}
            {...props}
          >
            <span>{displayContent}</span>
            {required && (
              <span
                data-testid="required-indicator"
                className="text-[var(--solarized-red)] font-bold text-xs"
                aria-hidden="true"
              >
                {requiredIndicator}
              </span>
            )}
            {isEditable && (
              <Pencil
                size={12}
                className="opacity-0 group-hover:opacity-80 transition-opacity text-[var(--solarized-cyan)] shrink-0"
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
          className="inline-flex items-center gap-1 text-[11px] text-[var(--solarized-red)] font-medium"
        >
          <AlertCircle size={12} className="shrink-0" aria-hidden="true" />
          <span>{errorText}</span>
        </div>
      )}
      {!errorText && helperText && (
        <div
          data-testid="label-helper-text"
          className="text-[11px] text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] opacity-80"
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
  if (variant === "error") return "text-[var(--solarized-red)]";
  if (variant === "success") return "text-[var(--solarized-green)]";
  return "text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] opacity-80";
}

export const FieldLabel = Label;
export const FieldHelperText: React.FC<{
  children?: ReactNode;
  variant?: "default" | "error" | "success";
  className?: string;
}> = ({ children, variant = "default", className = "" }) => (
  <div
    className={cx("text-[11px]", resolveHelperVariantClass(variant), className)}
  >
    {children}
  </div>
);
