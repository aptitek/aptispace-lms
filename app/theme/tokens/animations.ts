export const durations = {
  // Legacy / convenience tokens
  instant: { value: "0ms" },
  fastest: { value: "75ms" },
  fast: { value: "150ms" },
  normal: { value: "250ms" },
  slow: { value: "400ms" },
  slowest: { value: "600ms" },
  spring: { value: "450ms" },

  // Official Material 3 Duration Scale
  short1: { value: "50ms" },
  short2: { value: "100ms" },
  short3: { value: "150ms" },
  short4: { value: "200ms" },
  medium1: { value: "250ms" },
  medium2: { value: "300ms" },
  medium3: { value: "350ms" },
  medium4: { value: "400ms" },
  long1: { value: "450ms" },
  long2: { value: "500ms" },
  long3: { value: "550ms" },
  long4: { value: "600ms" },
  extraLong1: { value: "700ms" },
  extraLong2: { value: "800ms" },
  extraLong3: { value: "900ms" },
  extraLong4: { value: "1000ms" },
};

export const easings = {
  // Official Material 3 Easing Curves
  emphasized: { value: "cubic-bezier(0.2, 0, 0, 1)" },
  emphasizedDecelerate: { value: "cubic-bezier(0.05, 0.7, 0.1, 1)" },
  emphasizedAccelerate: { value: "cubic-bezier(0.3, 0, 0.8, 0.15)" },
  standard: { value: "cubic-bezier(0.2, 0, 0, 1)" },
  standardDecelerate: { value: "cubic-bezier(0, 0, 0.2, 1)" },
  standardAccelerate: { value: "cubic-bezier(0.3, 0, 1, 1)" },
  legacy: { value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  legacyDecelerate: { value: "cubic-bezier(0, 0, 0.2, 1)" },
  legacyAccelerate: { value: "cubic-bezier(0.4, 0, 1, 1)" },
  linear: { value: "linear" },

  // Physics Spring Curves
  springDefault: { value: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  springFast: { value: "cubic-bezier(0.175, 0.885, 0.32, 1.275)" },
  springBouncy: { value: "cubic-bezier(0.68, -0.6, 0.32, 1.6)" },
  smooth: { value: "cubic-bezier(0.4, 0, 0.2, 1)" },
};

export const keyframes = {
  spin: {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
  pulse: {
    "0%, 100%": { opacity: "1" },
    "50%": { opacity: "0.5" },
  },
  ping: {
    "75%, 100%": { transform: "scale(2)", opacity: "0" },
  },
  bounce: {
    "0%, 100%": {
      transform: "translateY(-25%)",
      animationTimingFunction: "cubic-bezier(0.8,0,1,1)",
    },
    "50%": {
      transform: "none",
      animationTimingFunction: "cubic-bezier(0,0,0.2,1)",
    },
  },
  fadeIn: {
    "0%": { opacity: "0" },
    "100%": { opacity: "1" },
  },
  scaleUp: {
    "0%": { transform: "scale(0.95)", opacity: "0" },
    "100%": { transform: "scale(1)", opacity: "1" },
  },
  holoShimmer: {
    "0%": { backgroundPosition: "0% 50%" },
    "50%": { backgroundPosition: "100% 50%" },
    "100%": { backgroundPosition: "0% 50%" },
  },

  // M3 Archetype Transitions
  m3ContainerTransformEnter: {
    "0%": {
      opacity: "0",
      transform: "scale(0.92) translateY(16px)",
    },
    "100%": {
      opacity: "1",
      transform: "scale(1) translateY(0)",
    },
  },
  m3ContainerTransformExit: {
    "0%": {
      opacity: "1",
      transform: "scale(1) translateY(0)",
    },
    "100%": {
      opacity: "0",
      transform: "scale(0.92) translateY(12px)",
    },
  },
  m3SharedAxisXForwardEnter: {
    "0%": {
      opacity: "0",
      transform: "translateX(30px)",
    },
    "100%": {
      opacity: "1",
      transform: "translateX(0)",
    },
  },
  m3SharedAxisXBackwardEnter: {
    "0%": {
      opacity: "0",
      transform: "translateX(-30px)",
    },
    "100%": {
      opacity: "1",
      transform: "translateX(0)",
    },
  },
  m3SharedAxisYEnter: {
    "0%": {
      opacity: "0",
      transform: "translateY(20px)",
    },
    "100%": {
      opacity: "1",
      transform: "translateY(0)",
    },
  },
  m3SharedAxisZEnter: {
    "0%": {
      opacity: "0",
      transform: "scale(0.88)",
    },
    "100%": {
      opacity: "1",
      transform: "scale(1)",
    },
  },
  m3FadeThroughEnter: {
    "0%": {
      opacity: "0",
      transform: "scale(0.96)",
    },
    "100%": {
      opacity: "1",
      transform: "scale(1)",
    },
  },
  m3FadeThroughExit: {
    "0%": {
      opacity: "1",
    },
    "100%": {
      opacity: "0",
    },
  },
  m3FadeEnter: {
    "0%": { opacity: "0" },
    "100%": { opacity: "1" },
  },
  m3FadeExit: {
    "0%": { opacity: "1" },
    "100%": { opacity: "0" },
  },
};
