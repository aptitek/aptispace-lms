import React from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { GenericIdCard } from "~/components/molecules/GenericIdCard";
import { Badge } from "~/components/atoms/Badge";
import { Avatar } from "~/components/molecules/Avatar";
import { Label } from "~/components/atoms/Label";
import type { AuthSession } from "~/lib/auth.server";

export interface OnboardingCardProps {
  session?: AuthSession | null;
  studentName?: string;
  studentId?: string;
  avatarUrl?: string;
  schoolName?: string;
  schoolLocation?: string;
  academicTrack?: string;
  expiryYear?: string;
  className?: string;
}

export const OnboardingCard: React.FC<OnboardingCardProps> = ({
  session,
  studentName,
  studentId,
  avatarUrl,
  schoolName,
  schoolLocation,
  academicTrack,
  expiryYear = "2028",
  className,
}) => {
  const { t } = useTranslation(["auth", "common"]);

  const resolvedStudentName =
    studentName ||
    session?.displayName ||
    session?.email ||
    "Alexandre V. Dupont";

  const resolvedStudentId = studentId || "STD-2026-8560";
  const resolvedSchoolName =
    schoolName || t("common:card.demoSchoolName", "AptiSpace Institute");
  const resolvedSchoolLocation =
    schoolLocation || t("common:card.demoSchoolLocation", "Paris • Sophia Antipolis");
  const resolvedAcademicTrack =
    academicTrack || t("common:card.demoAcademicTrack", "AI & Cloud Engineering");

  const nameParts = resolvedStudentName.trim().split(" ");
  const surname = nameParts.length > 1 ? nameParts.slice(1).join(" ") : resolvedStudentName;
  const firstName = nameParts.length > 1 ? nameParts[0] : "";

  return (
    <div
      data-testid="onboarding-card-section"
      className={cx(
        css({
          width: "full",
          maxWidth: "480px",
          display: "flex",
          flexDirection: "column",
          gap: "4",
        }),
        className,
      )}
    >
      <div className="relative w-full shadow-2xl rounded-2xl overflow-hidden border border-[var(--solarized-base1)]/40 dark:border-[var(--solarized-base01)]/50">
        <GenericIdCard
          variant="glass"
          orientation="landscape"
          face="recto"
          rotation={180}
          showChipSlot={true}
          chipType="security-chip"
          chipFinish="gold"
          chipSide="right"
          showNfcCircuit={true}
          nfcVariant="copper"
          showGuilloche={true}
          guillocheVariant="blue-gold"
          showMicrotext={true}
          showHoloLogo={true}
          holoLogoPosition="top-right"
          showHoloOverlay={true}
          holoStrength={1.2}
          showMrzSlot={true}
          showMrzValidation={false}
          rounded={true}
          data-testid="onboarding-id1-card"
        >
          <div className="p-3 sm:p-3.5 flex flex-col justify-between h-full select-none">
            {/* Top: Institution & Year Badge */}
            <div className="flex items-center justify-between pb-1 border-b border-[var(--solarized-base1)]/20 dark:border-[var(--solarized-base01)]/30">
              <div className="flex flex-col">
                <span className="text-[10px] sm:text-xs font-bold font-mono tracking-wider uppercase text-[var(--solarized-cyan)]">
                  {resolvedSchoolName}
                </span>
                <span className="text-[8px] sm:text-[9px] font-mono text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)]">
                  {resolvedSchoolLocation}
                </span>
              </div>
              <div className="flex items-center gap-1.5 pr-14">
                <Badge size="xs" variant="glass" tone="cyan" pill className="font-mono font-bold tracking-wider">
                  2026-2027
                </Badge>
              </div>
            </div>

            {/* Middle: Biometric Avatar on the left + Field groups */}
            <div className="flex items-center gap-3 sm:gap-4 my-1 flex-1 min-h-0">
              <div className="shrink-0 flex items-center">
                <Avatar
                  shape="id-photo"
                  size="cnie"
                  src={avatarUrl}
                  alt={resolvedStudentName}
                  hasFramingGuides
                  className="w-20 h-[104px] sm:w-24 sm:h-[120px] shadow-sm"
                />
              </div>

              {/* Student Identity Information */}
              <div className="flex flex-col justify-between h-full min-w-0 flex-1 pr-14 sm:pr-16 py-0.5">
                <div>
                  <Label size="xs" variant="mono">
                    {t("common:card.studentName", "NOM / Surname")}
                  </Label>
                  <span className="text-xs sm:text-sm font-bold text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] uppercase tracking-tight truncate block font-[var(--font-casual)] mt-0.5">
                    {surname.toUpperCase()}
                  </span>
                </div>

                <div>
                  <Label size="xs" variant="mono">
                    {t("common:card.firstName", "PRÉNOM / Given Names")}
                  </Label>
                  <span className="text-xs sm:text-sm font-bold text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] tracking-tight truncate block font-[var(--font-casual)] mt-0.5">
                    {firstName || "—"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <Label size="xs" variant="mono">
                      {t("common:card.track", "PROGRAM / Track")}
                    </Label>
                    <span className="text-[10px] sm:text-xs font-semibold text-[var(--solarized-cyan)] truncate block font-mono mt-0.5">
                      {resolvedAcademicTrack}
                    </span>
                  </div>

                  <div className="shrink-0 text-right">
                    <Label size="xs" variant="mono">
                      {t("common:card.expires", "EXP")}
                    </Label>
                    <span className="text-[10px] sm:text-xs font-bold font-mono text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] block mt-0.5">
                      {expiryYear}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar: Unique ID Code & Verification Status */}
            <div className="flex items-center justify-between pt-1 border-t border-[var(--solarized-base1)]/20 dark:border-[var(--solarized-base01)]/30 text-[9px] sm:text-[10px] font-mono">
              <span className="text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)] font-bold tracking-widest">
                {resolvedStudentId}
              </span>
              <div className="flex items-center gap-1 text-[var(--solarized-green)] font-semibold uppercase tracking-wider text-[8px] sm:text-[9px]">
                <Badge variant="subtle" tone="green" size="xs" showDot pulseDot>
                  {t("common:card.verifiedStatus", "ACTIVE • ISO 7810")}
                </Badge>
              </div>
            </div>
          </div>
        </GenericIdCard>
      </div>
    </div>
  );
};
