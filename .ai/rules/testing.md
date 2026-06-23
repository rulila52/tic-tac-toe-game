# Testing

## Principles

- **Test behavior, not implementation**: Test what the user sees and does, not internal component state.
- **Arrange-Act-Assert**: Structure every test with clear setup, action, and verification phases.
- **Descriptive naming**: `describe('GameBoard')` → `it('should mark cell with X when first player clicks')`.
- **Isolated tests**: Each test must be independent — no shared mutable state between tests.

## What to Test

| Priority | What | How |
|---|---|---|
| 🔴 Must | Game logic (win detection, turns, board state) | Unit tests with Vitest |
| 🟡 Should | Custom hooks | `renderHook` from Testing Library |
| 🟢 Nice | Component interactions (clicks, renders) | `render` + `userEvent` from Testing Library |

## What NOT to Test

- CSS / visual styles
- Internal component state directly
- Third-party library internals
- Implementation details (state variable names, effect count)

## File Convention

- Test file sits next to source: `GameBoard.tsx` → `GameBoard.test.tsx`
- Test utils / fixtures / mocks go into `src/__test-utils__/` directory
- Shared test setup goes into `src/setupTests.ts`

## Example

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';

import { GameBoard } from './GameBoard';

describe('GameBoard', () => {
  it('should mark cell with X when first player clicks', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GameBoard size={3} />);

    // Act
    const cell = screen.getByRole('button', { name: /cell 0-0/i });
    await user.click(cell);

    // Assert
    expect(cell).toHaveTextContent('X');
  });

  it('should not allow clicking an already marked cell', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GameBoard size={3} />);
    const cell = screen.getByRole('button', { name: /cell 0-0/i });

    // Act
    await user.click(cell); // First click — X
    await user.click(cell); // Second click — should be ignored

    // Assert
    expect(cell).toHaveTextContent('X'); // Still X, not O
  });
});
```
