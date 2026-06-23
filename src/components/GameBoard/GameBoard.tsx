import { useAppSelector } from '../../store'
import { selectBoard, selectWinLine, selectGameStatus, selectIsMyTurn } from '../../store/slices'
import { Cell } from '../Cell'
import styles from './GameBoard.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
type GameBoardProps = {
  onCellClick: (index: number) => void
}

// ── Component ──────────────────────────────────────────────────────────────
export function GameBoard({ onCellClick }: GameBoardProps) {
  const board = useAppSelector(selectBoard)
  const winLine = useAppSelector(selectWinLine)
  const gameStatus = useAppSelector(selectGameStatus)
  const isMyTurn = useAppSelector(selectIsMyTurn)

  const isDisabled = !isMyTurn || gameStatus !== 'playing'

  return (
    <div className={styles.board} role="grid" aria-label="Tic-Tac-Toe board">
      {board.map((cellValue, index) => (
        <Cell
          key={index}
          value={cellValue}
          index={index}
          isWinning={winLine?.includes(index) ?? false}
          disabled={isDisabled || cellValue !== null}
          onClick={onCellClick}
        />
      ))}
    </div>
  )
}
