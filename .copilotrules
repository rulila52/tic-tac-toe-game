# AGENTS.md — Tic-Tac-Toe Project

> This file is the **single source of truth** for all AI coding assistants working on this project.
> It is automatically synced to tool-specific files via `npm run sync:ai-rules`.

---

## Project Overview

**Tic-Tac-Toe** — браузерная игра крестики-нолики с продвинутым функционалом.
Планируемые режимы: локальный PvP, AI-противник, онлайн-мультиплеер, кастомизация поля, рейтинги.

---

## Tech Stack

| Category | Tool |
|---|---|
| Framework | React 19 + Vite |
| Language | TypeScript (strict mode) |
| Styling | CSS Modules |
| State | Redux Toolkit |
| Testing | Vitest + React Testing Library |
| Linting | ESLint (flat config) |
| Formatting | Prettier |
| Package Manager | npm |

---

## Feature Development Cycle

Every feature MUST follow this pipeline in order. A feature is NOT complete until all steps pass.

```
1. Plan       → Create/update implementation plan. Discuss architecture before writing code.
2. Implement  → Write code following all rules from .ai/rules/.
3. Build      → npm run build — MUST pass with zero errors.
4. Lint       → npm run lint — MUST pass with zero errors, zero warnings.
5. Format     → npm run format:check — MUST pass.
6. Test       → npm run test — ALL tests MUST be green.
7. Review     → Update walkthrough with summary of changes.
```

Full pipeline shortcut: `npm run check:all`

---

## Commands

```bash
npm run dev            # Start dev server
npm run build          # TypeScript check + Vite build
npm run lint           # ESLint — zero tolerance
npm run lint:fix       # ESLint — auto-fix
npm run format         # Prettier — write
npm run format:check   # Prettier — check only
npm run test           # Vitest — single run
npm run test:watch     # Vitest — watch mode
npm run test:coverage  # Vitest — with coverage
npm run check:all      # Full pipeline: build + lint + format + test
npm run sync:ai-rules  # Sync AGENTS.md → tool-specific copies
```

---

## Project Structure

```
src/
├── components/          # React UI components (PascalCase files)
│   ├── GameBoard/
│   │   ├── GameBoard.tsx
│   │   ├── GameBoard.module.css
│   │   ├── GameBoard.test.tsx
│   │   └── index.ts
│   └── index.ts         # Barrel export
├── hooks/               # Custom React hooks (useSomething.ts)
│   └── index.ts
├── utils/               # Pure functions, helpers (camelCase files)
│   └── index.ts
├── services/            # API calls, WebSocket, external integrations
│   └── index.ts
├── types/               # Shared TypeScript types
│   └── index.ts
├── store/               # Redux Toolkit — store config + slices
│   ├── slices/
│   └── index.ts
├── styles/              # Global styles, CSS Custom Properties
│   └── globals.css
├── App.tsx
├── App.module.css
└── main.tsx
```

### File Colocation Rules

- Component files live together: `Component.tsx`, `Component.module.css`, `Component.test.tsx`, `index.ts`
- Every directory has an `index.ts` barrel export for its public API
- Test files sit next to the source file they test

---

## Detailed Rules

The following rule files contain detailed coding standards. AI agents MUST read and follow all of them:

| Rule File | Description |
|---|---|
| [`.ai/rules/typescript.md`](.ai/rules/typescript.md) | TypeScript strict mode, type safety, import/export conventions |
| [`.ai/rules/error-handling.md`](.ai/rules/error-handling.md) | Error boundaries, custom errors, graceful degradation |
| [`.ai/rules/memory-management.md`](.ai/rules/memory-management.md) | Effect cleanup, AbortController, memoization, refs |
| [`.ai/rules/code-style.md`](.ai/rules/code-style.md) | Naming conventions, component size limits, general rules |
| [`.ai/rules/testing.md`](.ai/rules/testing.md) | Testing principles, priorities, file conventions |
| [`.ai/rules/css-modules.md`](.ai/rules/css-modules.md) | CSS Modules, design tokens, responsive approach |
| [`.ai/rules/redux-toolkit.md`](.ai/rules/redux-toolkit.md) | Slices, typed hooks, selectors, async operations |
| [`.ai/rules/anti-patterns.md`](.ai/rules/anti-patterns.md) | Forbidden patterns with correct alternatives |
