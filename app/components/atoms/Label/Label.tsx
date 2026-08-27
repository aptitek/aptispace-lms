import React, {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type KeyboardEvent,
  type LabelHTMLAttributes,
} from "react";
import { css, cx } from "styled-system/css";
import { label, type LabelVariantProps } from "styled-system/recipes";
import { Icon } from "~/components/atoms/Icon";

export type LabelSize = NonNullable<LabelVariantProps["size"]>;
export type LabelVariant = NonNullable<LabelVariantProps["variant"]>;

export interface LabelProps
  extends
    Omit<LabelHTMLAttributes<HTMLLabelElement>, "onChange">,
    LabelVariantProps {
  children?: ReactNode;
  value?: string;
  onSave?: (newValue: string) => void;
  onChange?: (value: string) => void;
  helperText?: ReactNode;
  errorText?: ReactNode;
  required?: boolean;
  requiredIndicator?: ReactNode;
  badge?: ReactNode;
  icon?: ReactNode;
  editTrigger?: "click" | "double-click" | "icon";
  className?: string;
  "data-testid"?: string;
}

function resolveInitialText(value?: string, children?: ReactNode): string {
  if (typeof value === "string") return value;
  if (typeof children === "string") return children;
  return "";
}

function EditableLabelInput({
  draft,
  setDraft,
  onChange,
  onSave,
  onCancel,
  dataTestId,
}: {
  draft: string;
  setDraft: (v: string) => void;
  onChange?: (v: string) => void;
  onSave: () => void;
  onCancel: () => void;
  dataTestId: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSave();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  return (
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
        onBlur={onSave}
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
            fontSize: "sm",
          }),
        )}
      />
      <button
        type="button"
        data-testid={`${dataTestId}-save-btn`}
        onClick={onSave}
        className={cx(
          "p-0.5 hover:opacity-80 transition-opacity",
          css({ color: "status.success.fg" }),
        )}
        aria-label="Save edit"
      >
        <Icon name="Check" size="sm" />
      </button>
      <button
        type="button"
        data-testid={`${dataTestId}-cancel-btn`}
        onClick={onCancel}
        className={cx(
          "p-0.5 hover:opacity-80 transition-opacity",
          css({ color: "status.error.fg" }),
        )}
        aria-label="Cancel edit"
      >
        <Icon name="X" size="sm" />
      </button>
    </div>
  );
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

  useEffect(() => {
    if (typeof value === "string") {
      setDraft(value);
    }
  }, [value]);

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

  const displayContent = typeof value === "string" ? value : children;
  const isClickTriggered = isEditable && editTrigger === "click";
  const isDoubleClickTriggered = isEditable && editTrigger === "double-click";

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
          <EditableLabelInput
            draft={draft}
            setDraft={setDraft}
            onChange={onChange}
            onSave={handleSave}
            onCancel={handleCancel}
            dataTestId={dataTestId}
          />
        ) : (
          <label
            data-testid={dataTestId}
            onClick={isClickTriggered ? handleStartEdit : undefined}
            onDoubleClick={isDoubleClickTriggered ? handleStartEdit : undefined}
            className={cx(label({ variant, size, isEditable }), className)}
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
              <Icon
                name="Pencil"
                size="xs"
                className={cx(
                  "opacity-0 group-hover:opacity-80 transition-opacity shrink-0",
                  css({ color: "accent.default" }),
                )}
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
          <Icon name="AlertCircle" size="xs" className="shrink-0" />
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
