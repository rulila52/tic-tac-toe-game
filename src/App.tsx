import { useAppSelector } from './store'
import { selectGameStatus, selectRoomId, selectConnectionStatus } from './store/slices'
import { useGame } from './hooks'
import { RoomLobby, GameBoard, StatusBar, ScoreBoard } from './components'
import styles from './App.module.css'

// ── App ────────────────────────────────────────────────────────────────────
export function App() {
  const { joinRoom, makeMove, rematch, leaveRoom } = useGame()

  const roomId = useAppSelector(selectRoomId)
  const gameStatus = useAppSelector(selectGameStatus)
  const connectionStatus = useAppSelector(selectConnectionStatus)

  const isInRoom = roomId !== null
  const isConnecting = connectionStatus === 'connecting'

  return (
    <main className={styles.main}>
      {!isInRoom ? (
        <RoomLobby onJoin={joinRoom} isConnecting={isConnecting} />
      ) : (
        <div className={styles.gameLayout}>
          <header className={styles.gameHeader}>
            <span className={styles.roomLabel}>
              Room: <strong>{roomId}</strong>
            </span>
          </header>

          <StatusBar onRematch={rematch} onLeave={leaveRoom} />

          {gameStatus !== 'waiting' && <GameBoard onCellClick={makeMove} />}

          <ScoreBoard />
        </div>
      )}
    </main>
  )
}
