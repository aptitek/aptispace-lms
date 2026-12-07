import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useOutletContext, type ActionFunctionArgs } from "react-router";
import { Card, CollectionHeader, Switch } from "reapti";
import { css } from "styled-system/css";
import { useSystemStatus } from "../../src/client/state/system-status-context";
import { ActionButton } from "../../src/components/atoms/ActionButton";
import type {
  AppBootstrapPayload,
  PatchPreferencesInput,
  SupportedLocale,
  SupportedThemeMode,
  SupportedThemeName,
  UserPreferences,
} from "../../src/core/contracts/settings";
import { createAppError } from "../../src/core/errors/app-error";
import { patchUserPreferencesInDb } from "../../src/server/auth/profile-settings";
import { verifyCsrfOrigin } from "../../src/server/auth/security";
import {
  jsonErrorResponse,
  openAuthenticatedScope,
  runSafeServerHandler,
} from "../../src/server/http-helpers";

const prefStackStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
});

const optionRowStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
});

const choiceGroupStyle = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "2",
});

async function parsePatchRequestPayload(request: Request): Promise<unknown> {
  const contentType = request.headers.get("Content-Type") ?? "";
  if (contentType.includes("application/json")) {
    return request.json();
  }
  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

export async function action({ request, context }: ActionFunctionArgs) {
  return runSafeServerHandler("/settings/preferences", async () => {
    const method = request.method.toUpperCase();
    if (method !== "PATCH" && method !== "POST") {
      return new Response(null, { status: 405 });
    }
    const csrf = verifyCsrfOrigin(request);
    if (!csrf.ok) return jsonErrorResponse(csrf.error);

    const scope = await openAuthenticatedScope(request, context, "primary");
    if (!scope.ok) return jsonErrorResponse(scope.error);

    let rawInput: unknown;
    try {
      rawInput = await parsePatchRequestPayload(request);
    } catch {
      return jsonErrorResponse(createAppError({ code: "VALIDATION_FAILED" }));
    }

    const patchRes = await patchUserPreferencesInDb(
      scope.data.db,
      scope.data.session.userId,
      rawInput,
    );
    if (!patchRes.ok) return jsonErrorResponse(patchRes.error);

    return Response.json(
      { ok: true, data: patchRes.data },
      { headers: scope.data.collectCookies() },
    );
  });
}

function applyDraftPatch(
  prev: UserPreferences,
  patch: PatchPreferencesInput,
): UserPreferences {
  const visual = {
    locale: patch.locale ?? prev.locale,
    themeName: patch.themeName ?? prev.themeName,
    themeMode: patch.themeMode ?? prev.themeMode,
  };
  const a11y = {
    motionPreference: patch.motionPreference ?? prev.motionPreference,
    contrastPreference: patch.contrastPreference ?? prev.contrastPreference,
  };
  return { ...prev, ...visual, ...a11y, updatedAt: Date.now() };
}

function SegmentedChoiceRow<TValue extends string>(props: {
  readonly groupLabel: string;
  readonly activeValue: TValue;
  readonly choices: readonly {
    readonly value: TValue;
    readonly label: string;
    readonly testId: string;
  }[];
  readonly onChoose: (next: TValue) => void;
}) {
  return (
    <div className={optionRowStyle}>
      <span>{props.groupLabel}</span>
      <div
        role="group"
        aria-label={props.groupLabel}
        className={choiceGroupStyle}
      >
        {props.choices.map((choice) => (
          <ActionButton
            key={choice.value}
            tone={props.activeValue === choice.value ? "primary" : "secondary"}
            label={choice.label}
            dataTestId={choice.testId}
            onClick={() => props.onChoose(choice.value)}
          />
        ))}
      </div>
    </div>
  );
}

function AccessibilitySwitches(props: {
  readonly draft: UserPreferences;
  readonly onPatch: (patch: PatchPreferencesInput) => void;
}) {
  const { t, i18n } = useTranslation();
  return (
    <div className={prefStackStyle}>
      <div className={optionRowStyle}>
        <span>{t("settings.motion_reduced_label")}</span>
        <Switch
          checked={props.draft.motionPreference === "reduced"}
          ariaLabel={t("settings.motion_reduced_label")}
          locale={i18n.language}
          dataTestId="pref-motion-switch"
          onChange={() =>
            props.onPatch({
              motionPreference:
                props.draft.motionPreference === "reduced" ? "full" : "reduced",
            })
          }
        />
      </div>
      <div className={optionRowStyle}>
        <span>{t("settings.contrast_high_label")}</span>
        <Switch
          checked={props.draft.contrastPreference === "high"}
          ariaLabel={t("settings.contrast_high_label")}
          locale={i18n.language}
          dataTestId="pref-contrast-switch"
          onChange={() =>
            props.onPatch({
              contrastPreference:
                props.draft.contrastPreference === "high" ? "standard" : "high",
            })
          }
        />
      </div>
    </div>
  );
}

export default function SettingsPreferencesRoute() {
  const { t } = useTranslation();
  const bootstrap = useOutletContext<AppBootstrapPayload>();
  const sys = useSystemStatus();
  const [draft, setDraft] = useState<UserPreferences>(bootstrap.preferences);

  const applyOptimistic = (patch: PatchPreferencesInput) => {
    setDraft((prev) => applyDraftPatch(prev, patch));
    sys.enqueuePreferenceChange(patch);
  };

  return (
    <Card
      size="md"
      dataTestId="settings-preferences-card"
      header={<CollectionHeader title={t("settings.preferences_title")} />}
    >
      <div className={prefStackStyle}>
        <p>{t("settings.preferences_hint")}</p>
        <SegmentedChoiceRow<SupportedLocale>
          groupLabel={t("settings.locale_label")}
          activeValue={draft.locale}
          choices={[
            { value: "fr", label: t("settings.locale_fr"), testId: "pref-locale-fr" },
            { value: "en", label: t("settings.locale_en"), testId: "pref-locale-en" },
          ]}
          onChoose={(locale) => applyOptimistic({ locale })}
        />
        <SegmentedChoiceRow<SupportedThemeName>
          groupLabel={t("settings.theme_name_label")}
          activeValue={draft.themeName}
          choices={[
            { value: "solarized", label: t("settings.theme_solarized"), testId: "pref-theme-solarized" },
            { value: "debug", label: t("settings.theme_debug"), testId: "pref-theme-debug" },
          ]}
          onChoose={(themeName) => applyOptimistic({ themeName })}
        />
        <SegmentedChoiceRow<SupportedThemeMode>
          groupLabel={t("settings.theme_mode_label")}
          activeValue={draft.themeMode}
          choices={[
            { value: "light", label: t("settings.mode_light"), testId: "pref-mode-light" },
            { value: "dark", label: t("settings.mode_dark"), testId: "pref-mode-dark" },
            { value: "system", label: t("settings.mode_system"), testId: "pref-mode-system" },
          ]}
          onChoose={(themeMode) => applyOptimistic({ themeMode })}
        />
        <AccessibilitySwitches draft={draft} onPatch={applyOptimistic} />
      </div>
    </Card>
  );
}
