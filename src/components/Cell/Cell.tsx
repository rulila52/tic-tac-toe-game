import { clsx } from 'clsx'
import type { CellValue } from '../../types'
import styles from './Cell.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
type CellProps = {
  value: CellValue
  index: number
  isWinning: boolean
  disabled: boolean
  onClick: (index: number) => void
}

// ── Component ──────────────────────────────────────────────────────────────
export function Cell({ value, index, isWinning, disabled, onClick }: CellProps) {
  const handleClick = () => {
    if (!disabled && value === null) {
      onClick(index)
    }
  }

  return (
    <button
      id={`cell-${String(index)}`}
      className={clsx(
        styles.cell,
        value === 'X' && styles.cellX,
        value === 'O' && styles.cellO,
        isWinning && styles.cellWinning,
        !disabled && value === null && styles.cellClickable,
      )}
      onClick={handleClick}
      disabled={disabled || value !== null}
      aria-label={`Cell ${String(index)}, ${value ?? 'empty'}`}
    >
      {value !== null && (
        <span className={styles.mark} aria-hidden="true">
          {value}
        </span>
      )}
    </button>
  )
}
