---
trigger: model_decision
description: theme, color, dark mode, tokens, styling
---

# AptiSpace LMS — Theme Engine & Semantic Tokens

> **CRITICAL RULE**: The application relies on a multi-theme engine powered by Panda CSS. Hardcoded primitive colors break this engine and are strictly prohibited.

## 1. Semantic Token Mandate
*   **DO:** Map all colors, spacings, and typographies to semantic tokens (e.g., `colors.surface.primary`, `colors.border.muted`) defined in `panda.config.ts`.
*   **DO NOT:** Use raw primitive color values (e.g., `#FF0000`, `blue.500`, `rgba(0,0,0,0.5)`) inside component TSX files.

## 2. Multi-Theme Architecture
*   **DO:** Support multi-theming via data attributes on the root element (e.g., `[data-theme=solarized]`, `[data-theme=light]`, `[data-theme=dark]`).
*   **DO:** Consume the theme via a global state selector/provider that injects the selected theme string into the HTML `data-theme` attribute.

## 3. The "Dev Theme" Visual Linter
*   **DO:** Ensure the `panda.config.ts` includes a `[data-theme=dev]` condition.
*   **DO:** Map all semantic tokens in the `dev` theme to aggressively contrasting, high-visibility colors (e.g., neon magenta backgrounds, lime green text). 
*   **PURPOSE:** This acts as a visual linter. If a component looks "normal" while the `dev` theme is active, it means the developer incorrectly hardcoded a primitive color instead of using a semantic token.