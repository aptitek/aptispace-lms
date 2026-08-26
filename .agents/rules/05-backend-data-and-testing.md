---
trigger: model_decision
description: database, drizzle, cloudflare, react router, tests, i18n
---

# AptiSpace LMS — Backend, Data Flow & QA Guidelines

## 1. Backend & Edge Database
*   **Edge Data Mutations:** Use React Router loaders and actions exclusively for server-side logic and data fetching, strictly avoiding external/intermediate API layers.
*   **D1 SQLite via Drizzle:** All database entities live in `src/server/db/schema.ts` using `drizzle-orm/sqlite-core`. Inject Drizzle DB instances directly into loaders/actions.
*   **Safe Migrations:** Schema alterations must be performed via Drizzle Kit migration files. Generate migrations with `npm run db:generate`.

## 2. Strict Localization (i18n)
*   **Zero Hardcoded Strings:** All user-facing strings must be defined in translations files and consumed via the `useI18n()` hook.
*   **Key Hierarchy:** Structure translation keys logically by domain/feature (e.g., `nav.courses`, `quiz.submit`).

## 3. Testing & Quality Assurance
*   **Vitest:** Write tests in `tests/` matching `.test.ts(x)`.
*   **Coverage:** Test edge cases, empty states, and error handling.