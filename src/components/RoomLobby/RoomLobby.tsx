import { useState, useCallback, useRef } from 'react'
import { clsx } from 'clsx'
import styles from './RoomLobby.module.css'

// ── Types ──────────────────────────────────────────────────────────────────
type RoomLobbyProps = {
  onJoin: (roomId: string) => void
  isConnecting: boolean
}

const ROOM_ID_PLACEHOLDER = 'e.g. battle-room-42'

// ── Component ──────────────────────────────────────────────────────────────
export function RoomLobby({ onJoin, isConnecting }: RoomLobbyProps) {
  const [roomId, setRoomId] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const trimmedId = roomId.trim()

  const handleSubmit = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (trimmedId.length > 0) {
        onJoin(trimmedId)
      }
    },
    [trimmedId, onJoin],
  )

  const handleGenerate = useCallback(() => {
    const generated = Math.random().toString(36).slice(2, 8)
    setRoomId(generated)
    inputRef.current?.focus()
  }, [])

  const handleCopy = useCallback(async () => {
    if (trimmedId.length === 0) return
    try {
      await navigator.clipboard.writeText(`${window.location.origin}?room=${trimmedId}`)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      // clipboard not available — silently ignore
    }
  }, [trimmedId])

  return (
    <div className={styles.lobby}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoX}>X</span>
          <span className={styles.logoDivider}>/</span>
          <span className={styles.logoO}>O</span>
        </div>
        <h1 className={styles.title}>Tic-Tac-Toe</h1>
        <p className={styles.subtitle}>Real-time multiplayer — two players, one room</p>
      </div>

      {/* Form */}
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label htmlFor="room-id-input" className={styles.label}>
          Room ID
        </label>
        <div className={styles.inputRow}>
          <input
            id="room-id-input"
            ref={inputRef}
            className={styles.input}
            type="text"
            value={roomId}
            onChange={(e) => {
              setRoomId(e.target.value)
            }}
            placeholder={ROOM_ID_PLACEHOLDER}
            maxLength={40}
            autoComplete="off"
            spellCheck={false}
            disabled={isConnecting}
          />
          <button
            id="btn-generate"
            type="button"
            className={styles.btnIcon}
            onClick={handleGenerate}
            title="Generate random room ID"
            disabled={isConnecting}
          >
            ↺
          </button>
        </div>

        <button
          id="btn-join"
          type="submit"
          className={clsx(styles.btnJoin, isConnecting && styles.btnJoinLoading)}
          disabled={trimmedId.length === 0 || isConnecting}
        >
          {isConnecting ? <span className={styles.spinner} aria-hidden="true" /> : null}
          {isConnecting ? 'Connecting…' : 'Join / Create Room'}
        </button>
      </form>

      {/* Copy link */}
      {trimmedId.length > 0 && (
        <button
          id="btn-copy-link"
          type="button"
          className={styles.btnCopy}
          onClick={() => {
            void handleCopy()
          }}
        >
          {copied ? '✓ Link copied!' : '🔗 Copy invite link'}
        </button>
      )}

      {/* Instructions */}
      <div className={styles.instructions}>
        <p>Enter any room ID and share it with a friend.</p>
        <p>
          The first to join gets <span className={styles.xTag}>X</span>, the second gets{' '}
          <span className={styles.oTag}>O</span>.
        </p>
      </div>
    </div>
  )
}
