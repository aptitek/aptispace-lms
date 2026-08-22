# AptiSpace LMS — Agent Guidelines

> This project is a **Learning Management System (LMS)** built on Cloudflare's edge platform.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18+ with TypeScript |
| Backend | Cloudflare Workers with Hono framework |
| Database | Cloudflare D1 (SQLite) via Drizzle ORM |
| Storage | Cloudflare R2 (object storage) |
| Cache / KV | Cloudflare KV |
| Design System | Atomic Design (atoms → molecules → organisms → templates → pages) |

## Core Principles

All code in this project must follow these principles:

- **DRY** — Don't Repeat Yourself. Extract shared logic into reusable utilities, hooks, or components.
- **TDD** — Write tests first. Red → Green → Refactor.
- **KISS** — Keep It Simple. Prefer clear, straightforward solutions over clever ones.
- **SRP** — Single Responsibility. Each module, component, and function should do one thing well.
- **SOLID** — Follow SOLID principles for maintainable, extensible code.

## Skill Collection

This workspace has **80 curated development skills** registered via `.agents/skills.json`. They cover:

| Domain | Skills |
|---|---|
| Software Principles | Clean code, TDD, refactoring, code review, simplification |
| Atomic Design System | Design systems, tokens, Radix UI, shadcn, visual quality |
| React | Functional patterns, fp-ts, optimistic UI, data contracts |
| TypeScript | fp-ts, scaffolding, MCP tools, Vitest, Drizzle ORM |
| Web Frontend | Accessibility, SEO, Lighthouse, i18n, observability |
| Cloudflare | Workers, security audit, Hono framework |
| Testing | E2E (Playwright, Cypress), Jest, Vitest, quality analysis |
| Architecture | ADRs, API design, DDD tactical patterns |
| Auth & Database | Auth patterns, Clerk, Supabase, Neon, Drizzle migrations |
| LMS Specific | Moodle API, lesson generation, i18n for learners |

**Before writing code**, check if a relevant skill exists for the task at hand. Read its `SKILL.md` to follow established patterns and best practices.

See the full skill inventory: [skills/lms-cloudflare-stack/README.md](./skills/lms-cloudflare-stack/README.md)

## Conventions

- **Component structure**: Follow Atomic Design — atoms, molecules, organisms, templates, pages.
- **State management**: Prefer React hooks and context; escalate to external state only when justified.
- **API layer**: Use Hono on Cloudflare Workers. Define typed API contracts between frontend and backend.
- **Database**: Define schemas with Drizzle ORM. Use migrations for all schema changes.
- **Testing**: Unit tests with Vitest, E2E with Playwright. Aim for meaningful coverage, not 100%.
- **Accessibility**: All UI must meet WCAG 2.1 AA. Use semantic HTML and ARIA where needed.
- **Error handling**: Use `fp-ts` Option/Either patterns for type-safe error handling where appropriate.
