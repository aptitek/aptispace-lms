---
trigger: always_on
---

# AptiSpace LMS — Skill-First & Workflow Guidelines

> **Mandatory Agent Operating Protocol**: All agent operations, code generation, refactoring, and architectural decisions within this repository MUST be skill-driven. Every task begins with skill identification and adheres to the domain protocols established across the curated skill categories.
> **CRITICAL RULE**: Maximize the reuse of established community libraries and open-source standards. Do NOT reinvent the wheel.

## 1. Pre-Execution Verification
Every code or implementation response must begin with the **[Pre-Execution Check]** block confirming skill selection and rule compliance:

**[Pre-Execution Check]**
*   **Active Skills:** [e.g., `design-system`, `i18n-localization`, `clean-code-guard`]
*   **Architecture & Principles:** [Confirm SRP, DRY, KISS, TDD plan, and Community Code Reuse]
*   **UI & Component Level:** [Confirm component hierarchy and Park UI integration]
*   **Design Tokens & Styling:** [Confirm Panda CSS semantic tokens used; zero inline styles or hardcoded hex]
*   **i18n Localization:** [Confirm all user-visible strings use I18nContext / translation keys]
*   **Data & API Contracts:** [Confirm TypeScript / Drizzle / React Router loaders typed interfaces]

## 2. Execution & Polish
*   **Follow TDD (Red → Green → Refactor):** Write or update unit tests with Vitest before or alongside feature implementation.
*   **Clean Code Guard:** Run simplification, verify SRP, remove dead code, and ensure zero lint/type errors (`npm run lint`).
*   **Taskfile Over NPM:** When using commands, start with tasks instead of npm. Keep all plugins up to date and improve the Taskfile whenever needed.

## 3. Verification Checklist Before Completion
1.  [ ] **Lint & Types**: `npm run lint` passes with 0 errors.
2.  [ ] **Tests**: `npm run test` runs and all tests pass.
3.  [ ] **Design Tokens**: Verified no hardcoded hex/inline styles exist in TSX.
4.  [ ] **i18n**: Verified no raw text literals exist in UI components.
5.  [ ] **Community Code**: Verified that no custom logic was written for a problem already solved by an integrated standard library.