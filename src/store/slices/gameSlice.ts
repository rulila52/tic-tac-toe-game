import { createSlice, createSelector } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../index'
import type { Mark, GameState, Stats, ConnectionStatus, WsServerMessage } from '../../types'
import { createEmptyBoard } from '../../utils'

// ── State Shape ────────────────────────────────────────────────────────────
type GameSliceState = {
  roomId: string | null
  playerMark: Mark | null
  connectionStatus: ConnectionStatus
  gameState: GameState
  stats: Stats
  errorMessage: string | null
}

const initialGameState: GameState = {
  board: createEmptyBoard(),
  currentTurn: 'X',
  status: 'waiting',
  winner: null,
  winLine: null,
}

const initialStats: Stats = {
  xWins: 0,
  oWins: 0,
  draws: 0,
  totalGames: 0,
}

const initialState: GameSliceState = {
  roomId: null,
  playerMark: null,
  connectionStatus: 'disconnected',
  gameState: initialGameState,
  stats: initialStats,
  errorMessage: null,
}

// ── Slice ──────────────────────────────────────────────────────────────────
export const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setConnectionStatus(state, action: PayloadAction<ConnectionStatus>) {
      state.connectionStatus = action.payload
      if (action.payload === 'disconnected' || action.payload === 'error') {
        state.gameState.status = 'waiting'
      }
    },

    handleServerMessage(state, action: PayloadAction<WsServerMessage>) {
      const msg = action.payload

      switch (msg.type) {
        case 'WAITING_FOR_PLAYER':
          state.roomId = msg.payload.roomId
          state.playerMark = msg.payload.playerMark
          state.gameState = msg.payload.gameState
          state.stats = msg.payload.stats
          state.errorMessage = null
          break

        case 'GAME_STARTED':
          state.roomId = msg.payload.roomId
          state.playerMark = msg.payload.playerMark
          state.gameState = msg.payload.gameState
          state.stats = msg.payload.stats
          state.errorMessage = null
          break

        case 'GAME_UPDATED':
          state.gameState = msg.payload.gameState
          state.stats = msg.payload.stats
          state.errorMessage = null
          break

        case 'GAME_OVER':
          state.gameState = msg.payload.gameState
          state.stats = msg.payload.stats
          break

        case 'PLAYER_LEFT':
          state.gameState = msg.payload.gameState
          state.stats = msg.payload.stats
          state.errorMessage = 'Opponent disconnected. Waiting for a new player…'
          break

        case 'ERROR':
          state.errorMessage = msg.payload.message
          break

        default: {
          const _exhaustive: never = msg
          throw new Error(`Unhandled server message: ${String(_exhaustive)}`)
        }
      }
    },

    clearError(state) {
      state.errorMessage = null
    },

    resetRoom(state) {
      state.roomId = null
      state.playerMark = null
      state.gameState = initialGameState
      state.stats = initialStats
      state.errorMessage = null
    },
  },
})

export const { setConnectionStatus, handleServerMessage, clearError, resetRoom } = gameSlice.actions

// ── Selectors ──────────────────────────────────────────────────────────────
export const selectRoomId = (state: RootState) => state.game.roomId
export const selectPlayerMark = (state: RootState) => state.game.playerMark
export const selectConnectionStatus = (state: RootState) => state.game.connectionStatus
export const selectGameState = (state: RootState) => state.game.gameState
export const selectStats = (state: RootState) => state.game.stats
export const selectErrorMessage = (state: RootState) => state.game.errorMessage
export const selectBoard = (state: RootState) => state.game.gameState.board
export const selectCurrentTurn = (state: RootState) => state.game.gameState.currentTurn
export const selectGameStatus = (state: RootState) => state.game.gameState.status
export const selectWinner = (state: RootState) => state.game.gameState.winner
export const selectWinLine = (state: RootState) => state.game.gameState.winLine

export const selectIsMyTurn = createSelector(
  [selectCurrentTurn, selectPlayerMark, selectGameStatus],
  (currentTurn, playerMark, status) =>
    status === 'playing' && playerMark !== null && currentTurn === playerMark,
)
