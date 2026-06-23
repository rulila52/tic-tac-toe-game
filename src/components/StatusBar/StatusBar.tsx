import { clsx } from 'clsx'
import { useAppSelector } from '../../store'
import {
  selectGameStatus,
  selectWinner,
  selectCurrentTurn,
  selectPlayerMark,
  selectConnectionStatus,
  selectErrorMessage,
  selectIsMyTurn,
} from '../../store/slices'
import { getStatusLabel } from '../../utils'
import styles from './StatusBar.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
type StatusBarProps = {
  onRematch: () => void
  onLeave: () => void
}

// ── Component ──────────────────────────────────────────────────────────────
export function StatusBar({ onRematch, onLeave }: StatusBarProps) {
  const status = useAppSelector(selectGameStatus)
  const winner = useAppSelector(selectWinner)
  const currentTurn = useAppSelector(selectCurrentTurn)
  const playerMark = useAppSelector(selectPlayerMark)
  const connectionStatus = useAppSelector(selectConnectionStatus)
  const errorMessage = useAppSelector(selectErrorMessage)
  const isMyTurn = useAppSelector(selectIsMyTurn)

  const isFinished = status === 'finished'
  const isPlaying = status === 'playing'

  return (
    <div className={styles.statusBar} role="status" aria-live="polite">
      {/* Connection badge */}
      <div
        className={clsx(
          styles.connectionBadge,
          connectionStatus === 'connected' && styles.connected,
          connectionStatus === 'connecting' && styles.connecting,
          connectionStatus === 'disconnected' && styles.disconnected,
          connectionStatus === 'error' && styles.error,
        )}
      >
        <span className={styles.dot} />
        {connectionStatus === 'connected' ? 'Online' : connectionStatus}
      </div>

      {/* Player mark indicator */}
      {playerMark !== null && (
        <div className={clsx(styles.markBadge, playerMark === 'X' ? styles.markX : styles.markO)}>
          You are <strong>{playerMark}</strong>
        </div>
      )}

      {/* Error */}
      {errorMessage !== null && <p className={styles.errorMsg}>{errorMessage}</p>}

      {/* Turn / result */}
      {isPlaying && (
        <p className={clsx(styles.turnMsg, isMyTurn ? styles.myTurn : styles.opponentTurn)}>
          {isMyTurn ? '⚡ Your turn' : `Waiting for ${currentTurn}…`}
        </p>
      )}

      {isFinished && (
        <>
          <p
            className={clsx(
              styles.resultMsg,
              winner === playerMark && styles.win,
              winner !== 'draw' && winner !== playerMark && styles.lose,
              winner === 'draw' && styles.draw,
            )}
          >
            {getStatusLabel(status, winner, playerMark)}
          </p>
          <div className={styles.actions}>
            <button id="btn-rematch" className={styles.btnPrimary} onClick={onRematch}>
              Rematch
            </button>
            <button id="btn-leave" className={styles.btnSecondary} onClick={onLeave}>
              Leave room
            </button>
          </div>
        </>
      )}
    </div>
  )
}
