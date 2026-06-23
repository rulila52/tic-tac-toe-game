# Error Handling

## Principles

- **Error Boundaries**: Wrap major UI sections in `ErrorBoundary` components. Never let an unhandled error crash the entire app.
- **Custom error classes**: Create domain-specific error classes extending `Error`. Always set the `name` property.
- **No silent catches**: Every `catch` block MUST either log, rethrow, or handle the error. Empty `catch {}` is forbidden.
- **Graceful degradation**: On network errors — show fallback UI, implement retry logic, display user-friendly messages. Never show raw error objects to users.
- **Validation at boundaries**: Validate external data (API responses, user input, URL params) at the point of entry using type guards or validation functions.

## Custom Error Classes

```typescript
// ✅ Good — domain-specific errors
export class GameError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GameError';
  }
}

export class NetworkError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message);
    this.name = 'NetworkError';
  }
}
```

## Catch Block Rules

```typescript
// ✅ Good — error is handled
try {
  await fetchGameState();
} catch (error: unknown) {
  if (error instanceof NetworkError) {
    dispatch(setConnectionError(error.message));
    return;
  }
  logger.error('Unexpected error fetching game state', error);
  throw error;
}

// ❌ Bad — silent catch
try {
  await fetchGameState();
} catch {}

// ❌ Bad — catch without handling
try {
  await fetchGameState();
} catch (e) {
  console.log(e);  // console.log is not proper handling
}
```
