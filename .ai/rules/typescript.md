# TypeScript Rules

## Strict Configuration

The project uses maximum strictness in `tsconfig.json`:

- `"strict": true`
- `"noUncheckedIndexedAccess": true`
- `"noImplicitReturns": true`
- `"noFallthroughCasesInSwitch": true`
- `"forceConsistentCasingInFileNames": true`

## Coding Rules

- **NEVER use `any`**. Use `unknown`, generics, or specific types instead. The ONLY exception is third-party libraries without type definitions — must include a comment explaining why.
- **NEVER use `@ts-ignore`**. If `@ts-expect-error` is absolutely required, it MUST have a justification comment.
- **Prefer `type` over `interface`** unless declaration merging is needed.
- **Always use `import type` / `export type`** for type-only imports and exports.
- **Prefer union types over enums**: `type Mark = 'x' | 'o'` instead of `enum Mark { X, O }`.
- **Exhaustive checks**: Use `never` type in switch defaults to catch unhandled cases at compile time.

## Examples

```typescript
// ✅ Good
type Mark = 'x' | 'o';
type CellState = Mark | null;

import type { GameState } from '../types';

function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${value}`);
}

// ❌ Bad
enum Mark { X, O }          // Use union type instead
let data: any;               // Use unknown or specific type
import { GameState } from '../types';  // Use import type
```
