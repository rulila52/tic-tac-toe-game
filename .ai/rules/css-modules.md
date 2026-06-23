# CSS Modules

## File Convention

- File naming: `ComponentName.module.css` next to the component file.
- Import in component: `import styles from './ComponentName.module.css';`

## Design Tokens

All visual constants defined as CSS Custom Properties in `src/styles/globals.css` under `:root`:

- Colors (background, text, accent, error, success)
- Spacing scale (xs → 2xl)
- Typography (font family, size scale)
- Border radii
- Transitions (fast, normal, slow)
- Shadows (sm, md, lg)

Components MUST use these tokens instead of hardcoded values:

```css
/* ✅ Good */
.container {
  padding: var(--space-md);
  color: var(--color-text-primary);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast);
}

/* ❌ Bad — hardcoded values */
.container {
  padding: 16px;
  color: #e0e0e0;
  border-radius: 8px;
  transition: background-color 150ms ease;
}
```

## Styling Rules

- **No inline styles**: Exception — values computed dynamically at runtime (e.g., `style={{ gridTemplateColumns }}` for dynamic board size).
- **Mobile-first**: Write base styles for mobile, add complexity via `min-width` media queries.
- **Prefer CSS animations**: Use `transition` and `@keyframes`. Apply `will-change` only with measured performance need.
- **Class composition**: Use `composes` from CSS Modules or `clsx` utility for conditional classes.

```typescript
// ✅ Good — conditional classes with clsx
import { clsx } from 'clsx';
import styles from './Cell.module.css';

<div className={clsx(styles.cell, isActive && styles.cellActive)} />
```

## Class Naming

Use camelCase within CSS Modules:

```css
/* ✅ Good */
.gameBoard { }
.cellActive { }
.statusMessage { }

/* ❌ Bad — kebab-case doesn't work well with JS property access */
.game-board { }
.cell-active { }
```
