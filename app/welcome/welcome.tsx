import React from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { GenericIdCard } from "~/components/molecules/GenericIdCard/GenericIdCard";
import { FlipCard } from "~/components/atoms/FlipCard/FlipCard";
import { InstitutionBadge } from "~/components/atoms/InstitutionBadge/InstitutionBadge";
import { UsernameBadge } from "~/components/atoms/UsernameBadge/UsernameBadge";
import { AcademicYearBadge } from "~/components/atoms/AcademicYearBadge/AcademicYearBadge";
import { CardAvatar } from "~/components/atoms/CardAvatar/CardAvatar";
import { Badge } from "~/components/atoms/Badge/Badge";
import { Button } from "~/components/atoms/Button/Button";
import { ZenithThemeToggle } from "~/components/atoms/ZenithThemeToggle";

export function Welcome() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language.startsWith("fr") ? "en" : "fr";
    void i18n.changeLanguage(nextLang);
  };

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] flex flex-col items-center justify-between p-6 sm:p-12 font-sans selection:bg-[var(--md-sys-color-primary)] selection:text-white transition-colors duration-300">
      {/* Header with Navigation, Zenith Theme Switcher & Language Toggle */}
      <header className="w-full max-w-5xl flex items-center justify-between border-b border-[var(--md-sys-color-outline-variant)] pb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[var(--solarized-cyan)] to-[var(--solarized-blue)] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-cyan-500/20">
            A
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--md-sys-color-on-surface)]">{t("appName")}</h1>
            <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
              {t("homeSubtitle")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ZenithThemeToggle size="sm" />

          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="font-mono text-xs"
          >
            🌐 {i18n.language.toUpperCase().slice(0, 2)}
          </Button>

          <Link to="/edge-status">
            <Button variant="secondary" size="sm">
              {t("viewEdgeStatus")}
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Interactive Student ID Card Showcase */}
      <section className="flex-1 w-full max-w-5xl flex flex-col items-center justify-center py-12 gap-8">
        <div className="text-center space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 mb-2 flex-wrap justify-center">
            <Badge variant="cyan" size="sm">ISO/IEC 7810 ID-1</Badge>
            <Badge variant="gold" size="sm">ICAO 9303 TD1</Badge>
            <Badge variant="cyan" size="sm">OVD Hologram Seal</Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 dark:text-neutral-50">
            {t("welcome")}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {t("card.flipCard")} • Click / Enter / Space
          </p>
        </div>

        {/* 3D Flippable Holographic ID Card */}
        <div className="w-full max-w-[430px]">
          <FlipCard
            trigger="click"
            front={
              <GenericIdCard
                variant="chip-slot"
                chipType="security-chip"
                chipFinish="gold"
                showSecurityLayers
                securityPreset="enhanced"
                guillocheVariant="blue-gold"
                showHoloLogo
                holoLogoPosition="top-right"
                holoLogoProps={{
                  size: "sm",
                  variant: "crest",
                  finish: "hologram-rainbow",
                }}
                showHoloOverlay
                holoStrength={1.2}
                className="shadow-2xl shadow-neutral-900/10 dark:shadow-cyan-950/20"
              >
                <div className="p-4 flex flex-col justify-between h-full relative z-10">
                  <div className="flex items-start justify-between pr-10">
                    <InstitutionBadge
                      institutionName={t("card.schoolName")}
                      subTitle={t("card.schoolLocation")}
                    />
                  </div>

                  <div className="flex items-end justify-between gap-4 mt-auto">
                    <div className="flex items-center gap-3">
                      <CardAvatar
                        size="sm"
                        hasFramingGuides
                        alt={t("card.photoPlaceholder")}
                      />
                      <UsernameBadge
                        surname="DUPONT"
                        givenNames="Alexandre"
                        studentId="STD-2025-8849"
                        program="Ingénierie Logicielle & Systèmes Cloud"
                      />
                    </div>
                    <AcademicYearBadge year="2025 - 2026" isActive />
                  </div>
                </div>
              </GenericIdCard>
            }
            back={
              <GenericIdCard
                variant="glossy"
                face="verso"
                showSecurityLayers
                securityPreset="enhanced"
                guillocheVariant="blue-gold"
                showHoloLogo
                holoLogoPosition="top-right"
                holoLogoProps={{
                  size: "sm",
                  variant: "seal",
                  finish: "gold-foil",
                }}
                showMrzSlot
                mrzData={{
                  issuingState: "FRA",
                  documentNumber: "A01234567",
                  birthDate: "020415",
                  sex: "M",
                  expiryDate: "291231",
                  nationality: "FRA",
                  surname: "DUPONT",
                  givenNames: "ALEXANDRE",
                  optionalData1: "STD20258849",
                }}
                showMrzValidation
                className="shadow-2xl shadow-neutral-900/10 dark:shadow-cyan-950/20"
              >
                <div className="p-4 flex flex-col justify-between h-full relative z-10">
                  <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 dark:text-neutral-400">
                    <span>{t("card.propertyNotice")}</span>
                  </div>
                  <div className="text-[8px] font-mono text-neutral-400 dark:text-neutral-500 mt-2">
                    {t("card.emergencyContact")}
                  </div>
                </div>
              </GenericIdCard>
            }
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-5xl border-t border-[var(--md-sys-color-outline-variant)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--md-sys-color-on-surface-variant)]">
        <p>{t("poweredBy")}</p>
        <p className="font-mono">{t("card.standardNotice")}</p>
      </footer>
    </main>
  );
}
