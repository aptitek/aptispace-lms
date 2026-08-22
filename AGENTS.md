# AptiSpace LMS — Agent Guidelines

> This project is a **Learning Management System (LMS)** built on Cloudflare's edge platform.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18+ with TypeScript, Vite |
| Backend | Cloudflare Workers with Hono framework |
| Database | Cloudflare D1 (SQLite) via Drizzle ORM |
| Storage | Cloudflare R2 (object storage) |
| Cache / KV | Cloudflare KV |
| Styling / Tokens | Material 3 Design Tokens (CSS Custom Properties), `@material/web` |
| Design System | Atomic Design (atoms → molecules → organisms → templates → pages) |
| Localization | Custom React i18n Context (`src/client/i18n`) |
| Testing | Vitest (`tests/`) |

## Core Principles

All code in this project must follow these principles:

- **DRY** — Don't Repeat Yourself. Extract shared logic into reusable utilities, hooks, or components.
- **TDD** — Write tests first. Red → Green → Refactor.
- **KISS** — Keep It Simple. Prefer clear, straightforward solutions over clever ones.
- **SRP** — Single Responsibility. Each module, component, and function should do one thing well.
- **SOLID** — Follow SOLID principles for maintainable, extensible code.

## Mandatory Skill-First Execution

This workspace contains **curated development skills** across 10 distinct domains registered via `.agents/skills.json`.

**Before writing code, refactoring, or planning changes:**
1. Consult the **Skill Routing Matrix** in [guideline.md](./guideline.md).
2. Activate the relevant skills for the task domain (e.g., `clean-code-guard`, `design-system`, `vitest-skill`, `hono`, `drizzle-orm-expert`, `lesson-generator`).
3. Include the **`[Pre-Execution Check]`** block in your output.

Full Skill Inventory: [skills/lms-cloudflare-stack/README.md](./skills/lms-cloudflare-stack/README.md)  
Comprehensive Engineering Guidelines: [guideline.md](./guideline.md)

## Conventions

- **Component structure**: Follow Atomic Design — `atoms`, `material`, `molecules`, `organisms`, `templates`, `pages`.
- **Design tokens**: Use Material 3 CSS variables (`var(--md-sys-color-...)`). Zero hardcoded hex colors or inline `style=` attributes.
- **State management**: Prefer React hooks and context; escalate to external state only when justified.
- **API layer**: Use Hono on Cloudflare Workers. Define typed API contracts between frontend and backend in `src/shared/`.
- **Database**: Define schemas in `src/server/db/schema.ts` with Drizzle ORM (`drizzle-orm/sqlite-core`). Use migrations for all schema changes.
- **Testing**: Unit & integration tests with Vitest. Run `npm run test` and `npm run lint`.
- **Accessibility**: All UI must meet WCAG 2.1 AA. Use semantic HTML and ARIA where needed.
- **Localization**: No hardcoded text. All user strings must use `useI18n()` and `src/client/i18n/translations.ts`.
