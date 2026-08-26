import React from "react";
import { useTranslation } from "react-i18next";
import {
  generateTd1Mrz,
  validateTd1Mrz,
  type Td1MrzData,
} from "~/lib/icao9303";

export interface IcaoMrzZoneProps {
  data?: Td1MrzData;
  lines?: [string, string, string];
  showValidation?: boolean;
  className?: string;
}

export const IcaoMrzZone: React.FC<IcaoMrzZoneProps> = ({
  data,
  lines: customLines,
  showValidation = false,
  className = "",
}) => {
  const { t } = useTranslation();

  const computedLines: [string, string, string] = React.useMemo(() => {
    if (customLines) {
      return customLines;
    }
    if (data) {
      return generateTd1Mrz(data).lines;
    }
    return [
      "I<UTO<<<<<<<<<<<<<<<<<<<<<<<<<",
      "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
      "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    ];
  }, [customLines, data]);

  const validation = React.useMemo(() => {
    return validateTd1Mrz(computedLines);
  }, [computedLines]);

  return (
    <div
      role="region"
      aria-label={t("card.mrzZone")}
      className={`relative font-mono bg-white/95 dark:bg-black/90 text-neutral-900 dark:text-neutral-100 p-2.5 rounded border border-neutral-200 dark:border-neutral-800 shadow-xs tracking-[0.18em] select-all overflow-hidden ${className}`.trim()}
    >
      <pre className="font-mono text-[11px] sm:text-xs leading-[1.35] tracking-[0.2em] uppercase font-bold m-0 p-0 overflow-x-auto whitespace-pre">
        <code>{computedLines.join("\n")}</code>
      </pre>

      {showValidation && (
        <div className="absolute top-1 right-1 flex items-center gap-1">
          {validation.isValid ? (
            <span
              data-testid="mrz-valid-badge"
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
            >
              {t("card.mrzValid")}
            </span>
          ) : (
            <span
              data-testid="mrz-invalid-badge"
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300 dark:border-rose-800"
              title={validation.errors.join("; ")}
            >
              {t("card.mrzInvalid")}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
