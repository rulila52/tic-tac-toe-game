# Code Style

## Naming Conventions

| Entity | Convention | Example |
|---|---|---|
| Components | PascalCase | `GameBoard.tsx` |
| Hooks | camelCase with `use` prefix | `useGameState.ts` |
| Utils / helpers | camelCase | `calculateWinner.ts` |
| Types | PascalCase | `type GameState = ...` |
| Constants | UPPER_SNAKE_CASE | `const MAX_BOARD_SIZE = 10` |
| Booleans | `is` / `has` / `should` / `can` prefix | `isGameOver`, `hasWinner` |
| Event handlers (internal) | `handle` prefix | `handleCellClick` |
| Event handlers (props) | `on` prefix | `onCellClick` |
| CSS Module classes | camelCase | `.gameBoard`, `.cellActive` |

## Component Rules

- **Max 250 lines** per component file. Over 150 — consider decomposition.
- **One component per file**. One hook per file. Utils may be grouped by domain.
- **Named exports only**. No default exports (exception: lazy-loaded pages via `React.lazy`).
- **Destructure props** in the function signature:

```typescript
// ✅ Good
function GameBoard({ size, onMove }: GameBoardProps) { ... }

// ❌ Bad
function GameBoard(props: GameBoardProps) { ... }
```

- **Composition over inheritance**: Use `children`, render props, or composition patterns.
- **Separation of concerns**: Component = UI + minimal glue logic. Business logic goes into hooks or Redux slices.

## General Rules

- **No magic numbers**: Extract into named constants. Exception: `0`, `1`, `-1` in trivial contexts.
- **No nested ternaries**: Maximum 1 level. Use early returns, variables, or helper functions for complex conditions.
- **No `index` as sole key**: Lists must use stable, unique identifiers as `key` prop.
- **Tree-shakeable imports**: Import specific functions, not entire libraries.

```typescript
// ✅ Good
import { clsx } from 'clsx';

// ❌ Bad
import clsx from 'clsx';
```

- **No `console.log` in production code**: Use a dedicated logger utility. Remove all debug logs before completing a feature.
- **Barrel exports**: Every directory has an `index.ts` that re-exports the public API.
