# Memory & Resource Management

## Effect Cleanup

Every `useEffect` that creates a subscription, timer, or event listener MUST return a cleanup function.

```typescript
// ✅ Good — cleanup returned
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// ❌ Bad — no cleanup, listener leaks
useEffect(() => {
  window.addEventListener('resize', handleResize);
}, []);
```

## AbortController

All `fetch` requests MUST use `AbortController`, aborted on component unmount.

```typescript
// ✅ Good — fetch with abort
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch('/api/game', { signal: controller.signal });
      const data: unknown = await response.json();
      // validate and use data
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      logger.error('Failed to load game data', error);
    }
  }

  void loadData();
  return () => controller.abort();
}, []);
```

## Memoization

Use `useMemo` / `useCallback` only when there is a **measurable need**:

- Expensive computations (e.g., calculating all possible moves on a large board)
- Stable references passed to memoized child components
- Values used in dependency arrays of other hooks

Do NOT memoize everything by default — premature memoization adds complexity without benefit.

## Ref for Non-Render Values

Use `useRef` instead of `useState` for values that don't affect rendering:

```typescript
// ✅ Good — timer ID doesn't affect rendering
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

// ✅ Good — WebSocket connection doesn't trigger re-renders
const wsRef = useRef<WebSocket | null>(null);

// ❌ Bad — causes unnecessary re-renders
const [timerId, setTimerId] = useState<number | null>(null);
```

## Dangling Listeners

When adding `window` / `document` event listeners, always remove them on cleanup. This includes:

- `resize`, `scroll`, `keydown` handlers
- `beforeunload` handlers
- Custom events
- `matchMedia` change listeners
