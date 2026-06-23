# Redux Toolkit

## Slice Organization

- **One slice per domain**: `gameSlice.ts`, `settingsSlice.ts`, etc.
- Slices live in `src/store/slices/`.
- Store configuration lives in `src/store/index.ts`.

## createSlice

All reducers MUST be created via `createSlice`. Direct state mutation is allowed ONLY inside slice reducers (Immer handles immutability under the hood).

```typescript
// ✅ Good — mutation inside createSlice (Immer)
const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    makeMove(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      state.board[row][col] = state.currentPlayer;
      state.currentPlayer = state.currentPlayer === 'x' ? 'o' : 'x';
    },
    resetGame() {
      return initialState;
    },
  },
});
```

## Typed Hooks

Create and ALWAYS use typed hooks. Never use untyped `useSelector` / `useDispatch` directly.

```typescript
// src/store/hooks.ts
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

## Selectors

- Define selectors alongside the slice.
- Use `createSelector` from RTK for derived/memoized data.
- Keep selectors pure — no side effects.

```typescript
// ✅ Good — selector next to slice
export const selectBoard = (state: RootState) => state.game.board;
export const selectCurrentPlayer = (state: RootState) => state.game.currentPlayer;

// Derived selector with memoization
export const selectIsGameOver = createSelector(
  [selectBoard, selectWinner],
  (board, winner) => winner !== null || isBoardFull(board),
);
```

## Component Integration

- **No business logic in components**: Dispatch actions, read state via selectors. Logic lives in slices or thunks.
- **Async operations**: Use `createAsyncThunk` for async flows. Handle `pending`, `fulfilled`, `rejected` states explicitly.

```typescript
// ✅ Good — component only dispatches and reads
function GameBoard() {
  const board = useAppSelector(selectBoard);
  const dispatch = useAppDispatch();

  const handleCellClick = (row: number, col: number) => {
    dispatch(makeMove({ row, col }));
  };

  return /* UI only */;
}
```
