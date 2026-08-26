---
trigger: model_decision
description: styling, css, components, ui
---

# AptiSpace LMS — Strict Panda CSS Factory Rules

> **CRITICAL RULE**: The project uses Panda CSS as its exclusive styling engine. Traditional CSS modules, inline styles, and unstructured utility classes are strictly forbidden.

## 1. Enforcing the Factory Pattern
*   **DO:** Exclusively use the Panda CSS `styled` factory (e.g., `styled('div', { ... })`) or the `css()` function for authoring component styles.
*   **DO NOT:** Use inline styles (e.g., `style={{ color: 'red' }}`) under any circumstances.
*   **DO NOT:** Use string-based utility classes directly on JSX elements (e.g., `className="bg-blue-500 p-4"`).
*   **DO NOT:** Import generic CSS files for layout or component styling; everything must flow through the Panda CSS engine.

## 2. Micro-interactions & Polish
*   **DO:** Apply subtle transitions using Panda tokens for durations and easings. 
*   **DO NOT:** Leave custom UI elements unstyled or without proper focus/hover states.