export const durations = {
  instant: { value: "0ms" },
  fastest: { value: "75ms" },
  fast: { value: "150ms" },
  normal: { value: "250ms" },
  slow: { value: "400ms" },
  slowest: { value: "600ms" },
  spring: { value: "450ms" },
};

export const easings = {
  standard: { value: "cubic-bezier(0.2, 0, 0, 1)" },
  emphasized: { value: "cubic-bezier(0.2, 0, 0, 1)" },
  emphasizedDecelerate: { value: "cubic-bezier(0.05, 0.7, 0.1, 1)" },
  emphasizedAccelerate: { value: "cubic-bezier(0.3, 0, 0.8, 0.15)" },
  springDefault: { value: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  springFast: { value: "cubic-bezier(0.175, 0.885, 0.32, 1.275)" },
  springBouncy: { value: "cubic-bezier(0.68, -0.6, 0.32, 1.6)" },
  smooth: { value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  linear: { value: "linear" },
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
};
