// ── Marks & Board ──────────────────────────────────────────────────────────
export type Mark = 'X' | 'O'
export type CellValue = Mark | null

// ── Game Status ────────────────────────────────────────────────────────────
export type GameStatus = 'waiting' | 'playing' | 'finished'

// ── Game State ─────────────────────────────────────────────────────────────
export type GameState = {
  board: CellValue[]
  currentTurn: Mark
  status: GameStatus
  winner: Mark | 'draw' | null
  winLine: number[] | null
}

// ── Stats ──────────────────────────────────────────────────────────────────
export type Stats = {
  xWins: number
  oWins: number
  draws: number
  totalGames: number
}

// ── Connection ─────────────────────────────────────────────────────────────
export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

// ── WebSocket Messages: Client → Server ───────────────────────────────────
export type WsJoinRoom = {
  type: 'JOIN_ROOM'
  payload: { roomId: string }
}

export type WsMakeMove = {
  type: 'MAKE_MOVE'
  payload: { roomId: string; cellIndex: number }
}

export type WsRematch = {
  type: 'REMATCH'
  payload: { roomId: string }
}

export type WsClientMessage = WsJoinRoom | WsMakeMove | WsRematch

// ── WebSocket Messages: Server → Client ───────────────────────────────────
export type WsWaitingForPlayer = {
  type: 'WAITING_FOR_PLAYER'
  payload: { roomId: string; playerMark: Mark; gameState: GameState; stats: Stats }
}

export type WsGameStarted = {
  type: 'GAME_STARTED'
  payload: { roomId: string; playerMark: Mark; gameState: GameState; stats: Stats }
}

export type WsGameUpdated = {
  type: 'GAME_UPDATED'
  payload: { gameState: GameState; stats: Stats }
}

export type WsGameOver = {
  type: 'GAME_OVER'
  payload: { gameState: GameState; stats: Stats }
}

export type WsPlayerLeft = {
  type: 'PLAYER_LEFT'
  payload: { gameState: GameState; stats: Stats }
}

export type WsError = {
  type: 'ERROR'
  payload: { message: string }
}

export type WsServerMessage =
  | WsWaitingForPlayer
  | WsGameStarted
  | WsGameUpdated
  | WsGameOver
  | WsPlayerLeft
  | WsError
