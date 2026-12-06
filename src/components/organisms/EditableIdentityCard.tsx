import {
  memo, useCallback, useEffect, useMemo, useRef, useState,
  type ReactNode, type RefObject,
} from "react";
import { useTranslation } from "react-i18next";
import { FlipCard, Icon } from "reapti";
import { useCardHoloMasks } from "../../client/hooks/use-card-holo-masks";
import {
  cleanDomainName,
  DEFAULT_USERNAME_PATTERN,
} from "../../core/onboarding/email-format";
import type { Td1MrzData } from "../../core/onboarding/icao9303";
import type {
  CohortConfig,
  OnboardingProfile,
} from "../../core/onboarding/profile";
import { BrandWordmark } from "../atoms/BrandWordmark";
import { CardElectronics } from "../atoms/CardElectronics";
import { CardGuilloche } from "../atoms/CardGuilloche";
import { MrzZone } from "../atoms/MrzZone";
import { IdentityCardAvatar } from "../molecules/IdentityCardAvatar";
import {
  IdentityCardFields,
  type EditableIdentityField,
} from "../molecules/IdentityCardFields";
import { IdentityCardHeader } from "../molecules/IdentityCardHeader";

export type { EditableIdentityField };

const INTERACTIVE_CARD_TARGETS =
  "button, input, a, [role='button'], [role='textbox'], [data-no-flip]";

function useSurfaceFlipClick(
  frameRef: RefObject<HTMLDivElement | null>,
  onToggle: () => void,
) {
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;
    const onSurfaceClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(INTERACTIVE_CARD_TARGETS)) return;
      if (!target.closest(".flip_card_root")) return;
      onToggle();
    };
    el.addEventListener("click", onSurfaceClick);
    return () => el.removeEventListener("click", onSurfaceClick);
  }, [frameRef, onToggle]);
}

const CardFrontFace = memo(function CardFrontFace(props: {
  readonly institutionName: string;
  readonly schoolLogoUrl?: string;
  readonly cohort?: CohortConfig;
  readonly year?: string;
  readonly emailDomain?: string;
  readonly usernamePattern?: string;
  readonly profile: OnboardingProfile;
  readonly onFieldChange: (field: EditableIdentityField, value: string) => void;
  readonly onAvatarChange?: (avatarUrl: string) => void;
}) {
  const cleanDomain = cleanDomainName(props.emailDomain);
  const pattern = props.usernamePattern ?? DEFAULT_USERNAME_PATTERN;

  return (
    <div
      className="id-card-face id-card-front"
      data-testid="id-card-front-face"
    >
      <CardElectronics side="front" chipView="back" />
      <CardGuilloche
        seed={props.institutionName}
        dataTestId="id-card-guilloche-front"
      />
      <IdentityCardHeader
        institutionName={props.institutionName}
        {...(props.schoolLogoUrl ? { schoolLogoUrl: props.schoolLogoUrl } : {})}
        role={props.profile.role}
        {...(props.cohort ? { cohort: props.cohort } : {})}
        {...(props.year ? { year: props.year } : {})}
      />
      <hr className="id-card-divider" />
      <div className="id-card-body">
        <IdentityCardAvatar
          profile={props.profile}
          onAvatarChange={props.onAvatarChange}
        />
        <IdentityCardFields
          profile={props.profile}
          cleanDomain={cleanDomain}
          usernamePattern={pattern}
          onFieldChange={props.onFieldChange}
        />
      </div>
    </div>
  );
});

const CardBackMrzFace = memo(function CardBackMrzFace(props: {
  readonly mrzData: Td1MrzData;
}) {
  const { t } = useTranslation();
  return (
    <div className="id-card-face id-card-back" data-testid="id-card-back-face">
      <CardElectronics side="back" chipView="front" />
      <CardGuilloche
        seed="AptiSpace Academy"
        dataTestId="id-card-guilloche-back"
      />
      <div className="id-card-back-body">
        <div className="id-card-back-brand" data-testid="id-card-back-brand">
          <img
            src="/favicon.svg"
            alt={t("landing.brand_compact_alt")}
            className="id-card-back-icon"
            data-testid="id-card-back-icon"
          />
          <BrandWordmark dataTestId="id-card-back-wordmark" />
        </div>
        <p className="id-card-badge-caption">
          {t("onboarding.card.badge_type")}
        </p>
      </div>
      <MrzZone cardData={props.mrzData} showValidation />
    </div>
  );
});

const CardFlipButton = memo(function CardFlipButton(props: {
  readonly isFlipped: boolean;
  readonly label: string;
  readonly onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="onboarding-flip-button"
      aria-pressed={props.isFlipped}
      data-testid="identity-card-flip-btn"
      onClick={props.onToggle}
    >
      <Icon name="flip" opticalSize={18} />
      <span>{props.label}</span>
    </button>
  );
});

function useCardFlipState() {
  const [isFlipped, setIsFlipped] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const toggleFlip = useCallback(() => setIsFlipped((prev) => !prev), []);
  useSurfaceFlipClick(frameRef, toggleFlip);
  return { isFlipped, frameRef, toggleFlip };
}

function buildHoloMaskProps(masks: {
  readonly front?: string;
  readonly back?: string;
}) {
  return {
    ...(masks.front ? { holoMaskImage: masks.front } : {}),
    ...(masks.back ? { holoMaskImageBack: masks.back } : {}),
  };
}

const CardFlipSurface = memo(function CardFlipSurface(props: {
  readonly isFlipped: boolean;
  readonly locale: string;
  readonly ariaLabel: string;
  readonly holoMasks: { readonly front?: string; readonly back?: string };
  readonly frontContent: ReactNode;
  readonly backContent: ReactNode;
}) {
  return (
    <FlipCard
      interactive
      flipOnClick={false}
      isFlipped={props.isFlipped}
      isTransparent
      ratio="85.6/53.98"
      size="full"
      finish="holo"
      backFinish="holo"
      showHolo
      showHoloBack
      {...buildHoloMaskProps(props.holoMasks)}
      showSheen
      shineBorder={false}
      locale={props.locale}
      ariaLabel={props.ariaLabel}
      dataTestId="identity-flip-card"
      frontContent={props.frontContent}
      backContent={props.backContent}
    />
  );
});

export function EditableIdentityCard(props: {
  readonly institutionName: string;
  readonly schoolLogoUrl?: string;
  readonly cohort?: CohortConfig;
  readonly year?: string;
  readonly emailDomain?: string;
  readonly usernamePattern?: string;
  readonly profile: OnboardingProfile;
  readonly mrzData: Td1MrzData;
  readonly onFieldChange: (field: EditableIdentityField, value: string) => void;
  readonly onAvatarChange?: (avatarUrl: string) => void;
  readonly dataTestId?: string;
}) {
  const { t, i18n } = useTranslation();
  const flip = useCardFlipState();
  const holoMasks = useCardHoloMasks(
    flip.frameRef,
    props.institutionName,
    props.schoolLogoUrl,
  );
  const backElement = useMemo(
    () => <CardBackMrzFace mrzData={props.mrzData} />,
    [props.mrzData],
  );

  return (
    <div
      ref={flip.frameRef}
      className="onboarding-id-card-frame"
      data-testid={props.dataTestId ?? "editable-identity-card"}
    >
      <CardFlipSurface
        isFlipped={flip.isFlipped}
        locale={i18n.language}
        ariaLabel={t("onboarding.card.aria_label")}
        holoMasks={holoMasks}
        frontContent={<CardFrontFace {...props} />}
        backContent={backElement}
      />
      <CardFlipButton
        isFlipped={flip.isFlipped}
        label={t("onboarding.flip_hint")}
        onToggle={flip.toggleFlip}
      />
    </div>
  );
}
