---
trigger: always_on
---

# AptiSpace LMS — Skill-First & Clean Code Engineering Guidelines

> **Mandatory Agent Operating Protocol**: All agent operations, code generation, refactoring, and architectural decisions within this repository MUST be skill-driven. Every task begins with skill identification and adheres to the domain protocols established across the 10 curated skill categories. 
> **CRITICAL RULE**: Maximize the reuse of established community libraries and open-source standards. Do NOT reinvent the wheel.

---

## 1. The Skill-First Mandatory Workflow

Before proposing code, writing tests, or making architectural modifications, you MUST execute the following 3-stage process:

### Stage 1: Domain & Skill Routing
Identify the primary and secondary domains for the task from the 10 workspace skill clusters:

| Domain | Skill Cluster | Key Trigger Scenarios | Primary Skills |
|---|---|---|---|
| **01** | **Software Principles** | Clean code, refactoring, complexity cuts, review | `clean-code-guard`, `tdd`, `code-refactoring-refactor-clean`, `code-simplifier`, `kaizen`, `complexity-cuts` |
| **02** | **Atomic Design & Tokens** | UI layout, component hierarchy, design tokens, styling | `design-system`, `anti-ui-slop`, `design-taste-frontend`, `high-end-visual-design`, `design-spells` |
| **03** | **React & State** | Component state, data fetching, async UI, optimistic UI | `code-showcase-react-ui-patterns`, `frontend-optimistic-mutations`, `frontend-data-contracts`, `fp-react` |
| **04** | **TypeScript & ORM** | Type definitions, fp-ts, Drizzle ORM schemas & queries | `drizzle-orm-expert`, `vitest-skill`, `fp-ts-pragmatic`, `fp-refactor` |
| **05** | **Web & Frontend** | Accessibility (a11y), SEO, metadata, motion, i18n | `frontend-dev-guidelines`, `frontend-ui-engineering`, `i18n-localization`, `accessibility-compliance-accessibility-audit`, `fixing-accessibility` |
| **06** | **Cloudflare & Edge** | Workers, React Router Loaders/Actions, KV, R2, Edge performance | `cloudflare-workers-expert`, `cloudflare-security-audit` |
| **07** | **Testing** | Vitest unit/integration tests, E2E tests, coverage | `vitest-skill`, `testing-patterns`, `code-showcase-testing-patterns`, `brooks-test` |
| **08** | **Architecture & DDD** | API design, module boundaries, data flows, ADRs | `architecture`, `architecture-patterns`, `api-and-interface-design`, `ddd-tactical-patterns` |
| **09** | **Auth & Database** | D1 SQLite migrations, auth flows, permissions | `drizzle-orm-expert`, `drizzle-migration-conflict`, `auth-implementation-patterns` |
| **10** | **LMS Specific** | Course structure, flashcards, quizzes, Moodle API | `lesson-generator`, `moodle-external-api-development`, `i18n-localization` |

### Stage 2: Pre-Execution Verification
Every code or implementation response must begin with the **[Pre-Execution Check]** block confirming skill selection and rule compliance:

**[Pre-Execution Check]**
- **Active Skills:** [e.g., `design-system`, `i18n-localization`, `clean-code-guard`]
- **Architecture & Principles:** [Confirm SRP, DRY, KISS, TDD plan, and Community Code Reuse]
- **UI & Atomic Level:** [Atom / Molecule / Organism / Template / Page]
- **Design Tokens & Styling:** [Confirm M3 CSS variables used; zero inline styles or hardcoded hex]
- **i18n Localization:** [Confirm all user-visible strings use I18nContext / translation keys]
- **Data & API Contracts:** [Confirm TypeScript / Drizzle / React Router loaders typed interfaces] 

### Stage 3: Execution & Polish
- Follow **TDD (Red → Green → Refactor)**: write or update unit tests with Vitest before or alongside feature implementation.
- Enforce the **Clean Code Guard**: run simplification, verify SRP, remove dead code, and ensure zero lint/type errors (`npm run lint`).
- **Community Code First**: Before writing complex utilities or UI logic, explicitly check if a standard open-source library or existing primitive (e.g., Radix UI) can natively handle the requirement.

---

## 2. Core Architectural & Code Rules

### Priority 1: Core Principles (KISS · DRY · SRP · SOLID · TDD)
- **Single Responsibility Principle**: Every module, hook, and component must do exactly one thing well. Break complex views into smaller composable units.
- **Don't Repeat Yourself**: Reusable logic belongs in shared hooks (`src/client/utils`, `src/client/context`) or shared types (`src/shared`).
- **TDD Workflow**: Test critical business logic, data transformers, and UI states with `vitest`.

### Priority 2: Maximize Community Code (No Reinventing the Wheel)
- **Leverage Ecosystem**: Always prioritize robust, well-maintained community packages over custom implementations for standard problems (e.g., use established hooks for debounce, standard utilities for date manipulation).
- **Standardized Patterns**: Rely on established design patterns rather than custom, esoteric abstractions.

### Priority 3: UI & Atomic Design Hierarchy
Follow strict Atomic Design layering in `src/client/components/`:
- **Atoms** (`components/atoms/`, `components/material/`): Pure presentation, zero business logic or network fetch.
- **Molecules** (`components/molecules/`): Simple combinations of atoms (e.g., search input with icon, stat card).
- **Organisms** (`components/organisms/`): Feature-level components managing local UI state (e.g., course header, quiz card deck).
- **Templates** (`components/templates/`): Layout skeletons and grid arrangements.
- **Pages** (`components/pages/`): Routed views connecting domain data, context, and organisms.

### Priority 4: Design Tokens & Styling (Anti-UI Slop & M3)
- **Token First**: Strictly use Material 3 semantic variables defined in `src/client/styles/tokens.css` (e.g., `var(--md-sys-color-primary)`, `var(--md-sys-color-surface-container)`, `var(--font-casual)`).
- **No Hardcoded Values**: Never use raw hex codes (`#1e293b`), rgb strings, or inline `style={{ ... }}` in TSX files.
- **Micro-interactions & Polish**: Apply subtle transitions using tokens (`var(--md-duration-medium)`, `var(--md-sys-motion-easing-standard)`). Avoid generic, unstyled components.

### Priority 5: Strict Localization (i18n)
- **Zero Hardcoded Strings**: All user-facing strings must be defined in `src/client/i18n/translations.ts` and consumed via the `useI18n()` hook.
- **Key Hierarchy**: Structure translation keys logically by domain/feature (e.g., `nav.courses`, `quiz.submit`, `errors.notFound`).

### Priority 6: Backend & Edge Database (Cloudflare D1 + Drizzle ORM + React Router)
- **Edge Data Mutations**: Use React Router loaders and actions exclusively for server-side logic and data fetching, strictly avoiding external/intermediate API layers.
- **D1 SQLite via Drizzle**: All database entities live in `src/server/db/schema.ts` using `drizzle-orm/sqlite-core`.
- **Safe Migrations**: Schema alterations must be performed via Drizzle Kit migration files (`drizzle/`).

### Priority 7: Use and update Taskfile
- **Task instead of npm**: When using commands, start with tasks instead of npm and such
- **Prefer pnpm and modern tools**
- **Keep all plugins uptodate**: Always fix deprecation notices and keep using the latest version of all libraries.
- **Improve the Taskfile**: Update and add tools to the taskfile whenever needed.

---

## 3. Skill Activation Matrix & Quick Reference

When approaching a specific task, consult these skill directives:

| Task Type | Primary Skills to Invoke | Key Directives |
|---|---|---|
| **Create or Refactor a Component** | `design-system`<br>`anti-ui-slop`<br>`frontend-ui-engineering`<br>`i18n-localization` | 1. Choose correct atomic layer.<br>2. Use M3 CSS custom properties.<br>3. Extract all strings to `translations.ts`.<br>4. Implement loading, empty, and error states.<br>5. **Reuse existing UI primitives (e.g., Radix) before building custom elements.** |
| **Write or Modify Data Fetching/Mutation** | `cloudflare-workers-expert`<br>`frontend-data-contracts` | 1. Define data loading and mutations inside React Router loaders and actions.<br>2. Inject Drizzle DB instances directly into loaders/actions without intermediate APIs.<br>3. Share types implicitly via `useLoaderData` and `useActionData`. |
| **Schema or Database Query** | `drizzle-orm-expert`<br>`drizzle-migration-conflict` | 1. Update `src/server/db/schema.ts` with SQLite types.<br>2. Generate migrations with `npm run db:generate`.<br>3. Use relational queries and prepared statements. |
| **Testing & Quality Assurance** | `vitest-skill`<br>`tdd`<br>`testing-patterns`<br>`clean-code-guard` | 1. Write tests in `tests/` matching `.test.ts(x)`.<br>2. Test edge cases, empty states, and error handling.<br>3. Run `npm run test` and `npm run lint`. |
| **LMS Feature & Course Generation** | `lesson-generator`<br>`moodle-external-api-development` | 1. Follow structured lesson, quiz, and flashcard schemas.<br>2. Keep lesson metadata accessible and responsive. |

---



## 4. Verification Checklist Before Completion

Before marking any task as complete:
1. [ ] **Lint & Types**: `npm run lint` passes with 0 errors.
2. [ ] **Tests**: `npm run test` runs and all tests pass.
3. [ ] **Design Tokens**: Verified no hardcoded hex/inline styles exist in TSX.
4. [ ] **i18n**: Verified no raw text literals exist in UI components.
5. [ ] **Community Code**: Verified that no custom logic was written for a problem already solved by an integrated standard library or open-source package.
6. [ ] **Skill Compliance**: Verified the solution matches the best practices of the activated skills.