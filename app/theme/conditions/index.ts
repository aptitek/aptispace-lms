export const conditions = {
  // Theme conditions
  solarizedTheme: '[data-theme="solarized"] &',
  devTheme: '[data-theme="dev"] &',
  standardTheme: '[data-theme="standard"] &',

  // Mode conditions
  lightMode: '[data-color-mode="light"] &, .light &',
  darkMode: '[data-color-mode="dark"] &, .dark &',

  // Compound Theme + Mode conditions
  solarizedDark:
    '[data-theme="solarized"][data-color-mode="dark"] &, [data-theme="solarized"].dark &',
  solarizedLight:
    '[data-theme="solarized"][data-color-mode="light"] &, [data-theme="solarized"].light &',
  devDark:
    '[data-theme="dev"][data-color-mode="dark"] &, [data-theme="dev"].dark &',
  devLight:
    '[data-theme="dev"][data-color-mode="light"] &, [data-theme="dev"].light &',

  // Motion / Animation preference conditions
  reducedMotion: "@media (prefers-reduced-motion: reduce)",
  tactileMotion: '[data-animation="tactile"] &',
  smoothMotion: '[data-animation="smooth"] &',
  instantMotion: '[data-animation="instant"] &',
};
