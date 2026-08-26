export const animations = {
  tactileSpring: {
    value: {
      _reducedMotion: "none",
      _instantMotion: "none",
      _smoothMotion:
        "transform 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1)",
      _tactileMotion:
        "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      base: "transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    },
  },
  fadeSlow: {
    value: {
      _reducedMotion: "none",
      base: "opacity 300ms ease",
    },
  },
  modalEnter: {
    value: {
      _reducedMotion: "none",
      base: "transform 250ms cubic-bezier(0.05, 0.7, 0.1, 1), opacity 200ms ease",
    },
  },
};
