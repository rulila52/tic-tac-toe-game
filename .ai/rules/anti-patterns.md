# Anti-Patterns — FORBIDDEN

Every item below is a hard rule. Violations must be fixed before a feature is considered complete.

## Quick Reference

| ❌ Forbidden | ✅ Do Instead |
|---|---|
| `any` type | `unknown`, generics, or specific types |
| Empty `catch {}` | Log, rethrow, or handle the error |
| `console.log` in production | Use a logger utility |
| Direct state mutation (outside RTK slices) | Immutable updates or RTK slice reducers |
| Nested ternaries (> 1 level) | Early returns, variables, helper functions |
| `index` as sole `key` in lists | Stable unique IDs |
| `import *` or full-library imports | Named / specific imports |
| `@ts-ignore` | Fix the type error or use `@ts-expect-error` with justification |
| Default exports | Named exports |
| Inline styles | CSS Modules |
| `useEffect` without cleanup (when needed) | Always return cleanup function |
| Uncontrolled `fetch` without abort | Use `AbortController` |

## Detailed Examples

### State Mutation

```typescript
// ❌ Forbidden — direct mutation outside Redux
const newBoard = board;
newBoard[0][0] = 'x';

// ✅ Correct — immutable update
const newBoard = board.map((row, r) =>
  row.map((cell, c) => (r === 0 && c === 0 ? 'x' : cell)),
);
```

### Nested Ternaries

```typescript
// ❌ Forbidden — unreadable
const label = isWinner ? 'Win' : isDraw ? 'Draw' : isPlaying ? 'Playing' : 'Idle';

// ✅ Correct — helper function
function getGameLabel(state: GameStatus): string {
  switch (state) {
    case 'winner': return 'Win';
    case 'draw': return 'Draw';
    case 'playing': return 'Playing';
    case 'idle': return 'Idle';
    default: return assertNever(state);
  }
}
```

### List Keys

```typescript
// ❌ Forbidden — index as key
{items.map((item, index) => (\n  <Cell key={index} value={item} />\n))}

// ✅ Correct — stable unique ID
{items.map((item) => (\n  <Cell key={item.id} value={item} />\n))}
```
