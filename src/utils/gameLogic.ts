import type { CellValue, Mark } from '../types'

// ── Constants ──────────────────────────────────────────────────────────────
const BOARD_SIZE = 9

const WIN_LINES: readonly (readonly [number, number, number])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // cols
  [0, 4, 8],
  [2, 4, 6], // diagonals
]

// ── Helpers ────────────────────────────────────────────────────────────────

export function createEmptyBoard(): CellValue[] {
  return Array<CellValue>(BOARD_SIZE).fill(null)
}

export function isBoardFull(board: CellValue[]): boolean {
  return board.every((cell) => cell !== null)
}

export function checkWinner(board: CellValue[]): { winner: Mark; winLine: number[] } | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    const cellA = board[a]
    const cellB = board[b]
    const cellC = board[c]

    if (
      cellA !== null &&
      cellA !== undefined &&
      cellB !== null &&
      cellB !== undefined &&
      cellC !== null &&
      cellC !== undefined &&
      cellA === cellB &&
      cellA === cellC
    ) {
      return { winner: cellA, winLine: [a, b, c] }
    }
  }
  return null
}

export function getOpponentMark(mark: Mark): Mark {
  return mark === 'X' ? 'O' : 'X'
}

export function getStatusLabel(
  status: 'waiting' | 'playing' | 'finished',
  winner: Mark | 'draw' | null,
  playerMark: Mark | null,
): string {
  switch (status) {
    case 'waiting':
      return 'Waiting for opponent…'
    case 'finished':
      if (winner === 'draw') return "It's a draw!"
      if (winner === playerMark) return '🎉 You win!'
      return '😔 You lose'
    case 'playing':
      return ''
    default: {
      const _exhaustive: never = status
      throw new Error(`Unhandled status: ${String(_exhaustive)}`)
    }
  }
}
