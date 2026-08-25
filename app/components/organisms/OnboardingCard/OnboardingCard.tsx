import React from "react";
import { useTranslation } from "react-i18next";
import { css, cx } from "styled-system/css";
import { GenericIdCard } from "~/components/molecules/GenericIdCard/GenericIdCard";
import { InstitutionBadge } from "~/components/atoms/InstitutionBadge/InstitutionBadge";
import { CardAvatar } from "~/components/atoms/CardAvatar/CardAvatar";
import type { AuthSession } from "~/lib/auth.server";

export interface OnboardingCardProps {
  /**
   * Current authenticated user session.
   */
  session?: AuthSession | null;
  /**
   * Custom student name override. Defaults to session display name or preset.
   */
  studentName?: string;
  /**
   * Student ID identifier code.
   * @default "STD-2026-8560"
   */
  studentId?: string;
  /**
   * Biometric avatar image URL.
   */
  avatarUrl?: string;
  /**
   * Issuing academic institution name.
   */
  schoolName?: string;
  /**
   * Campus or institution sub-heading.
   */
  schoolLocation?: string;
  /**
   * Academic program / track name.
   */
  academicTrack?: string;
  /**
   * Optional custom container class names.
   */
  className?: string;
  /**
   * Test identifier.
   * @default "onboarding-card-section"
   */
  "data-testid"?: string;
}

const containerStyle = css({
  width: "full",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  p: "4",
  sm: { p: "6" },
  md: { p: "8" },
});

const cardWrapperStyle = css({
  width: "full",
  maxWidth: "580px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "transform 300ms ease, box-shadow 300ms ease",
});

const NFC_TURNS_COUNT = 4;
const ROTATION_DEGREES = 180;
const ICAO_TD1_CHAR_COUNT = 30;

export const OnboardingCard: React.FC<OnboardingCardProps> = ({
  session,
  studentName,
  studentId = "STD-2026-8560",
  avatarUrl,
  schoolName,
  schoolLocation,
  academicTrack,
  className,
  "data-testid": dataTestId = "onboarding-card-section",
}) => {
  const { t } = useTranslation(["common", "auth"]);

  const resolvedStudentName =
    studentName ||
    session?.displayName ||
    "Elena Rostova";

  const resolvedSchoolName =
    schoolName ||
    t("common:card.schoolName", "APTISPACE INSTITUTE OF TECHNOLOGY");

  const resolvedSchoolLocation =
    schoolLocation ||
    t("common:card.schoolLocation", "PARIS CAMPUS • ACADÉMIE DE PARIS");

  const resolvedAcademicTrack =
    academicTrack ||
    t("common:onboarding.academicTrack", "Edge Architect Track");

  // Formatted surname and given names for ID card display and ICAO TD1 MRZ
  const nameParts = resolvedStudentName.trim().split(" ");
  const surname = (nameParts[nameParts.length - 1] || "STUDENT").toUpperCase();
  const givenNames = nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : "Cadet";
  const mrzGivenNames = nameParts.length > 1 ? nameParts.slice(0, -1).join("<").toUpperCase() : "CADET";
  const mrzName = `${surname}<<${mrzGivenNames}`
    .padEnd(ICAO_TD1_CHAR_COUNT, "<")
    .slice(0, ICAO_TD1_CHAR_COUNT);

  const mrzLines: [string, string, string] = [
    "I<FRASTU856053987<<<<<<<<<<<<<<<",
    "0408256M2809014FRA<<<<<<<<<<<4",
    mrzName,
  ];

  return (
    <section
      data-testid={dataTestId}
      aria-label={t("common:onboarding.title", "Welcome aboard")}
      className={cx(containerStyle, className)}
    >
      <div className={cardWrapperStyle}>
        <GenericIdCard
          variant="glass"
          rotation={ROTATION_DEGREES}
          chipSide="right"
          showChipSlot={true}
          chipType="security-chip"
          chipFinish="gold"
          showNfcCircuit={true}
          nfcVariant="copper"
          nfcTurns={NFC_TURNS_COUNT}
          showMrzSlot={true}
          mrzLines={mrzLines}
          showMrzValidation={false}
          size="full"
          rounded={true}
          data-testid="onboarding-id1-card"
        >
          <div className="p-3 sm:p-3.5 flex flex-col justify-between h-full select-none">
            {/* Top: Institution & School Logo & Year */}
            <div className="flex items-center justify-between pb-1 border-b border-[var(--solarized-base1)]/20 dark:border-[var(--solarized-base01)]/30">
              <InstitutionBadge
                institutionName={resolvedSchoolName}
                subTitle={resolvedSchoolLocation}
              />
              <div className="flex items-center gap-1.5">
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--solarized-base2)]/80 dark:bg-[var(--solarized-base02)]/80 text-[var(--solarized-cyan)] border border-[var(--solarized-base1)]/30 dark:border-[var(--solarized-base01)]/30">
                  2026-2027
                </span>
              </div>
            </div>

            {/* Middle: Big Biometric Avatar on the left (inspired by CNIe) + Field groups */}
            <div className="flex items-center gap-3 sm:gap-4 my-1 flex-1 min-h-0">
              {/* Avatar on the left - Prominent biometric photo */}
              <div className="shrink-0 flex items-center">
                <CardAvatar
                  size="cnie"
                  src={avatarUrl}
                  alt={resolvedStudentName}
                  hasFramingGuides
                  className="w-20 h-[104px] sm:w-24 sm:h-[120px] shadow-sm"
                />
              </div>

              {/* Student Identity Information (pr-16 leaves clear margin for ISO 7816 chip on the right) */}
              <div className="flex flex-col justify-between h-full min-w-0 flex-1 pr-14 sm:pr-16 py-0.5">
                {/* NOM / Surname */}
                <div>
                  <span className="text-[7.5px] sm:text-[8px] font-mono uppercase tracking-wider text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] block leading-none">
                    {t("common:card.studentName", "NOM / Surname")}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[var(--solarized-base03)] dark:text-[var(--solarized-base3)] uppercase tracking-tight truncate block font-[var(--font-casual)] mt-0.5">
                    {surname}
                  </span>
                </div>

                {/* PRÉNOMS / Given names */}
                <div>
                  <span className="text-[7.5px] sm:text-[8px] font-mono uppercase tracking-wider text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] block leading-none">
                    {t("common:card.givenNames", "PRÉNOMS / Given names")}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-[var(--solarized-base02)] dark:text-[var(--solarized-base2)] truncate block mt-0.5">
                    {givenNames}
                  </span>
                </div>

                {/* Grid for Program / Track & Student ID */}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <div>
                    <span className="text-[7px] sm:text-[7.5px] font-mono uppercase tracking-wider text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] block leading-none">
                      {t("common:card.studentId", "N° ÉTUDIANT / ID")}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono font-bold text-[var(--solarized-cyan)] truncate block mt-0.5">
                      {studentId}
                    </span>
                  </div>
                  <div>
                    <span className="text-[7px] sm:text-[7.5px] font-mono uppercase tracking-wider text-[var(--solarized-base01)] dark:text-[var(--solarized-base0)] block leading-none">
                      {t("common:card.program", "FILIÈRE / Program")}
                    </span>
                    <span className="text-[8.5px] sm:text-[9.5px] font-medium text-[var(--solarized-base00)] dark:text-[var(--solarized-base1)] truncate block mt-0.5">
                      {resolvedAcademicTrack}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GenericIdCard>
      </div>
    </section>
  );
};
