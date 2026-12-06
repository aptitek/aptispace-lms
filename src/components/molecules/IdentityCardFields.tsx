import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { EditableTextField, type EditableChangeDetail } from "reapti";
import { generateUsernameFromPattern } from "../../core/onboarding/email-format";
import {
  extractEmailPrefix,
  type OnboardingProfile,
} from "../../core/onboarding/profile";

export type EditableIdentityField = "firstName" | "familyName" | "emailPrefix";

function useCardFieldHandlers(props: {
  readonly profile: OnboardingProfile;
  readonly cleanDomain: string;
  readonly usernamePattern: string;
  readonly onFieldChange: (field: EditableIdentityField, value: string) => void;
}) {
  const emailPrefix = useMemo(
    () =>
      props.cleanDomain
        ? extractEmailPrefix(props.profile.email)
        : props.profile.email,
    [props.cleanDomain, props.profile.email],
  );
  const manualEmailRef = useRef(Boolean(emailPrefix));

  const syncDerivedEmail = (first: string, last: string) => {
    if (manualEmailRef.current || !props.cleanDomain) return;
    const derived = generateUsernameFromPattern({
      firstName: first,
      lastName: last,
      pattern: props.usernamePattern,
    });
    props.onFieldChange("emailPrefix", derived);
  };

  const handleFirstChange = (_full: string, detail: EditableChangeDetail) => {
    const nextFirst = detail.editableValue.trim();
    props.onFieldChange("firstName", nextFirst);
    syncDerivedEmail(nextFirst, props.profile.familyName);
  };

  const handleFamilyChange = (_full: string, detail: EditableChangeDetail) => {
    const nextFamily = detail.editableValue.trim().toUpperCase();
    props.onFieldChange("familyName", nextFamily);
    syncDerivedEmail(props.profile.firstName, nextFamily);
  };

  const handleEmailChange = (_full: string, detail: EditableChangeDetail) => {
    manualEmailRef.current = true;
    props.onFieldChange("emailPrefix", detail.editableValue.trim());
  };

  return {
    emailPrefix,
    handleFirstChange,
    handleFamilyChange,
    handleEmailChange,
  };
}

function EmailField(props: {
  readonly emailPrefix: string;
  readonly cleanDomain: string;
  readonly onChange: (_full: string, detail: EditableChangeDetail) => void;
}) {
  const { t, i18n } = useTranslation();
  return (
    <EditableTextField
      id="id-card-email"
      label={t("onboarding.form.email")}
      value={props.emailPrefix}
      placeholder={t("onboarding.form.email_placeholder")}
      textVariant="titleMedium"
      validationMode="email"
      {...(props.cleanDomain
        ? { separator: "@", suffix: props.cleanDomain }
        : {})}
      required
      commitOnBlur
      locale={i18n.language}
      dataTestId="id-card-email"
      onChange={props.onChange}
    />
  );
}

export function IdentityCardFields(props: {
  readonly profile: OnboardingProfile;
  readonly cleanDomain: string;
  readonly usernamePattern: string;
  readonly onFieldChange: (field: EditableIdentityField, value: string) => void;
}) {
  const { t, i18n } = useTranslation();
  const handlers = useCardFieldHandlers(props);

  return (
    <div className="id-card-fields-column" data-no-flip="true">
      <EditableTextField
        id="id-card-first-name"
        label={t("onboarding.form.first_name")}
        value={props.profile.firstName}
        placeholder={t("onboarding.form.first_name_placeholder")}
        textVariant="titleMedium"
        required
        commitOnBlur
        locale={i18n.language}
        dataTestId="id-card-first-name"
        onChange={handlers.handleFirstChange}
      />
      <EditableTextField
        id="id-card-family-name"
        label={t("onboarding.form.family_name")}
        value={props.profile.familyName}
        placeholder={t("onboarding.form.family_name_placeholder")}
        textVariant="titleMedium"
        required
        commitOnBlur
        locale={i18n.language}
        dataTestId="id-card-family-name"
        onChange={handlers.handleFamilyChange}
      />
      <EmailField
        emailPrefix={handlers.emailPrefix}
        cleanDomain={props.cleanDomain}
        onChange={handlers.handleEmailChange}
      />
    </div>
  );
}
