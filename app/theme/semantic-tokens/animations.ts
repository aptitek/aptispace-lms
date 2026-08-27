export const animations = {
  tactileSpring: {
    value: {
      _reducedMotion: "none",
      _instantMotion: "none",
      _smoothMotion:
        "transform {durations.medium1} {easings.standard}, box-shadow {durations.medium1} {easings.standard}",
      _tactileMotion:
        "transform {durations.short3} {easings.springFast}, box-shadow {durations.short3} {easings.springFast}",
      base: "transform {durations.short3} {easings.springFast}, box-shadow {durations.short3} {easings.springFast}",
    },
  },
  fadeSlow: {
    value: {
      _reducedMotion: "none",
      base: "opacity {durations.medium2} {easings.standard}",
    },
  },
  fadeFast: {
    value: {
      _reducedMotion: "none",
      base: "opacity {durations.short3} {easings.standard}",
    },
  },
  modalEnter: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium1} {easings.emphasizedDecelerate}, opacity {durations.short4} {easings.standard}",
    },
  },
  containerTransform: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.long2} {easings.emphasized}, border-radius {durations.long2} {easings.emphasized}, opacity {durations.medium2} {easings.standard}",
    },
  },
  sharedAxisX: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium2} {easings.emphasizedDecelerate}, opacity {durations.medium2} {easings.standard}",
    },
  },
  sharedAxisY: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium2} {easings.emphasizedDecelerate}, opacity {durations.medium2} {easings.standard}",
    },
  },
  sharedAxisZ: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium3} {easings.emphasizedDecelerate}, opacity {durations.medium3} {easings.standard}",
    },
  },
  fadeThrough: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium2} {easings.emphasizedDecelerate}, opacity {durations.medium2} {easings.standard}",
    },
  },
  popoverEnter: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium1} {easings.emphasizedDecelerate}, opacity {durations.short4} {easings.standard}",
    },
  },
  toastEnter: {
    value: {
      _reducedMotion: "none",
      base: "transform {durations.medium2} {easings.emphasizedDecelerate}, opacity {durations.medium2} {easings.standard}",
    },
  },
};
