import { useAppSelector } from '../../store'
import { selectStats } from '../../store/slices'
import styles from './ScoreBoard.module.css'

// ── Component ──────────────────────────────────────────────────────────────
export function ScoreBoard() {
  const stats = useAppSelector(selectStats)

  const totalLabel =
    stats.totalGames > 0
      ? `${String(stats.totalGames)} game${stats.totalGames !== 1 ? 's' : ''} played`
      : null

  return (
    <div className={styles.scoreBoard} aria-label="Game statistics">
      <h2 className={styles.title}>Stats</h2>
      <div className={styles.grid}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>X wins</span>
          <span className={`${styles.statValue ?? ''} ${styles.xColor ?? ''}`}>{stats.xWins}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Draws</span>
          <span className={`${styles.statValue ?? ''} ${styles.drawColor ?? ''}`}>
            {stats.draws}
          </span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>O wins</span>
          <span className={`${styles.statValue ?? ''} ${styles.oColor ?? ''}`}>{stats.oWins}</span>
        </div>
      </div>
      {totalLabel !== null && <p className={styles.total}>{totalLabel}</p>}
    </div>
  )
}
