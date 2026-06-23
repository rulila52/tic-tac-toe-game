// @ts-check
const { WebSocketServer } = require('ws')

const PORT = 3001

/**
 * @typedef {'X' | 'O'} Mark
 * @typedef {Mark | null} CellValue
 * @typedef {'waiting' | 'playing' | 'finished'} GameStatus
 *
 * @typedef {{ board: CellValue[], currentTurn: Mark, status: GameStatus, winner: Mark | 'draw' | null, winLine: number[] | null }} GameState
 * @typedef {{ xWins: number, oWins: number, draws: number, totalGames: number }} Stats
 *
 * @typedef {{ players: import('ws').WebSocket[], marks: Map<import('ws').WebSocket, Mark>, gameState: GameState, stats: Stats }} Room
 */

/** @type {Map<string, Room>} */
const rooms = new Map()

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // cols
  [0, 4, 8],
  [2, 4, 6], // diags
]

/** @param {CellValue[]} board @returns {{ winner: Mark, winLine: number[] } | null} */
function checkWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (board[a] !== null && board[a] === board[b] && board[a] === board[c]) {
      return { winner: /** @type {Mark} */ (board[a]), winLine: line }
    }
  }
  return null
}

/** @param {CellValue[]} board @returns {boolean} */
function isBoardFull(board) {
  return board.every((cell) => cell !== null)
}

/** @returns {GameState} */
function createInitialGameState() {
  return {
    board: Array(9).fill(null),
    currentTurn: 'X',
    status: 'waiting',
    winner: null,
    winLine: null,
  }
}

/** @returns {Stats} */
function createInitialStats() {
  return { xWins: 0, oWins: 0, draws: 0, totalGames: 0 }
}

/**
 * @param {import('ws').WebSocket} ws
 * @param {object} msg
 */
function send(ws, msg) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(msg))
  }
}

/**
 * @param {Room} room
 * @param {object} msg
 */
function broadcast(room, msg) {
  for (const player of room.players) {
    send(player, msg)
  }
}

const wss = new WebSocketServer({ port: PORT })

wss.on('listening', () => {
  console.log(`[Server] Stub WebSocket server running on ws://localhost:${PORT}`)
})

wss.on('connection', (ws) => {
  console.log('[Server] New connection')

  ws.on('message', (raw) => {
    /** @type {unknown} */
    let msg
    try {
      msg = JSON.parse(raw.toString())
    } catch {
      send(ws, { type: 'ERROR', payload: { message: 'Invalid JSON' } })
      return
    }

    if (typeof msg !== 'object' || msg === null || !('type' in msg)) {
      send(ws, { type: 'ERROR', payload: { message: 'Malformed message' } })
      return
    }

    const { type } = /** @type {{ type: string, payload?: unknown }} */ (msg)
    const payload = /** @type {Record<string, unknown>} */ (
      'payload' in msg && typeof msg.payload === 'object' && msg.payload !== null ? msg.payload : {}
    )

    if (type === 'JOIN_ROOM') {
      const roomId = typeof payload.roomId === 'string' ? payload.roomId : null
      if (!roomId) {
        send(ws, { type: 'ERROR', payload: { message: 'roomId is required' } })
        return
      }

      if (!rooms.has(roomId)) {
        rooms.set(roomId, {
          players: [],
          marks: new Map(),
          gameState: createInitialGameState(),
          stats: createInitialStats(),
        })
      }

      const room = /** @type {Room} */ (rooms.get(roomId))

      // Already in this room?
      if (room.players.includes(ws)) {
        send(ws, { type: 'ERROR', payload: { message: 'Already in this room' } })
        return
      }

      // Room full?
      if (room.players.length >= 2) {
        send(ws, { type: 'ERROR', payload: { message: 'Room is full' } })
        return
      }

      room.players.push(ws)
      const playerMark = room.players.length === 1 ? 'X' : 'O'
      room.marks.set(ws, playerMark)

      console.log(`[Server] Player ${playerMark} joined room "${roomId}"`)

      if (room.players.length === 1) {
        room.gameState.status = 'waiting'
        send(ws, {
          type: 'WAITING_FOR_PLAYER',
          payload: { roomId, playerMark, gameState: room.gameState, stats: room.stats },
        })
      } else {
        // Both players ready — start the game
        room.gameState.status = 'playing'

        for (const player of room.players) {
          const mark = /** @type {Mark} */ (room.marks.get(player))
          send(player, {
            type: 'GAME_STARTED',
            payload: {
              roomId,
              playerMark: mark,
              gameState: room.gameState,
              stats: room.stats,
            },
          })
        }
      }
      return
    }

    if (type === 'MAKE_MOVE') {
      const roomId = typeof payload.roomId === 'string' ? payload.roomId : null
      const cellIndex = typeof payload.cellIndex === 'number' ? payload.cellIndex : -1

      if (!roomId || cellIndex < 0 || cellIndex > 8) {
        send(ws, { type: 'ERROR', payload: { message: 'Invalid move payload' } })
        return
      }

      const room = rooms.get(roomId)
      if (!room) {
        send(ws, { type: 'ERROR', payload: { message: 'Room not found' } })
        return
      }

      const { gameState, stats } = room
      const playerMark = room.marks.get(ws)

      if (!playerMark) {
        send(ws, { type: 'ERROR', payload: { message: 'You are not in this room' } })
        return
      }
      if (gameState.status !== 'playing') {
        send(ws, { type: 'ERROR', payload: { message: 'Game is not in progress' } })
        return
      }
      if (gameState.currentTurn !== playerMark) {
        send(ws, { type: 'ERROR', payload: { message: 'Not your turn' } })
        return
      }
      if (gameState.board[cellIndex] !== null) {
        send(ws, { type: 'ERROR', payload: { message: 'Cell already taken' } })
        return
      }

      // Apply move
      gameState.board[cellIndex] = playerMark
      gameState.currentTurn = playerMark === 'X' ? 'O' : 'X'

      const result = checkWinner(gameState.board)
      if (result) {
        gameState.status = 'finished'
        gameState.winner = result.winner
        gameState.winLine = result.winLine
        if (result.winner === 'X') stats.xWins++
        else stats.oWins++
        stats.totalGames++

        broadcast(room, { type: 'GAME_OVER', payload: { gameState, stats } })
        console.log(`[Server] Game over in room "${roomId}" — winner: ${result.winner}`)
      } else if (isBoardFull(gameState.board)) {
        gameState.status = 'finished'
        gameState.winner = 'draw'
        stats.draws++
        stats.totalGames++

        broadcast(room, { type: 'GAME_OVER', payload: { gameState, stats } })
        console.log(`[Server] Game over in room "${roomId}" — draw`)
      } else {
        broadcast(room, { type: 'GAME_UPDATED', payload: { gameState, stats } })
      }
      return
    }

    if (type === 'REMATCH') {
      const roomId = typeof payload.roomId === 'string' ? payload.roomId : null
      if (!roomId) {
        send(ws, { type: 'ERROR', payload: { message: 'roomId is required' } })
        return
      }

      const room = rooms.get(roomId)
      if (!room) {
        send(ws, { type: 'ERROR', payload: { message: 'Room not found' } })
        return
      }

      if (room.players.length < 2) {
        send(ws, { type: 'ERROR', payload: { message: 'Need 2 players for rematch' } })
        return
      }

      // Reset board, swap first-mover
      const prevFirstMark = room.gameState.currentTurn ?? 'X'
      room.gameState = {
        ...createInitialGameState(),
        status: 'playing',
        currentTurn: prevFirstMark === 'X' ? 'O' : 'X',
      }

      for (const player of room.players) {
        const mark = /** @type {Mark} */ (room.marks.get(player))
        send(player, {
          type: 'GAME_STARTED',
          payload: {
            roomId,
            playerMark: mark,
            gameState: room.gameState,
            stats: room.stats,
          },
        })
      }

      console.log(`[Server] Rematch started in room "${roomId}"`)
      return
    }

    send(ws, { type: 'ERROR', payload: { message: `Unknown message type: ${type}` } })
  })

  ws.on('close', () => {
    console.log('[Server] Connection closed')
    // Remove from any room
    for (const [roomId, room] of rooms.entries()) {
      const idx = room.players.indexOf(ws)
      if (idx !== -1) {
        room.players.splice(idx, 1)
        room.marks.delete(ws)
        // Notify remaining player
        if (room.players.length > 0) {
          room.gameState.status = 'waiting'
          broadcast(room, {
            type: 'PLAYER_LEFT',
            payload: { gameState: room.gameState, stats: room.stats },
          })
        }
        // Clean up empty rooms
        if (room.players.length === 0) {
          rooms.delete(roomId)
          console.log(`[Server] Room "${roomId}" deleted`)
        }
        break
      }
    }
  })

  ws.on('error', (err) => {
    console.error('[Server] WebSocket error:', err.message)
  })
})
