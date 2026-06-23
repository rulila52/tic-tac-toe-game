import { useEffect, useCallback } from 'react'
import { wsService } from '../services'
import { useAppDispatch, useAppSelector } from '../store'
import {
  handleServerMessage,
  setConnectionStatus,
  resetRoom,
  selectRoomId,
  selectPlayerMark,
  selectGameStatus,
  selectIsMyTurn,
} from '../store/slices'

// ── useGame ────────────────────────────────────────────────────────────────
export function useGame() {
  const dispatch = useAppDispatch()
  const roomId = useAppSelector(selectRoomId)
  const playerMark = useAppSelector(selectPlayerMark)
  const gameStatus = useAppSelector(selectGameStatus)
  const isMyTurn = useAppSelector(selectIsMyTurn)

  // Connect WS and subscribe to messages
  useEffect(() => {
    wsService.connect()

    const unsubMessage = wsService.onMessage((msg) => {
      dispatch(handleServerMessage(msg))
    })

    const unsubStatus = wsService.onStatus((status) => {
      if (status === 'connected') {
        dispatch(setConnectionStatus('connected'))
      } else if (status === 'disconnected') {
        dispatch(setConnectionStatus('disconnected'))
      } else {
        dispatch(setConnectionStatus('error'))
      }
    })

    return () => {
      unsubMessage()
      unsubStatus()
      wsService.disconnect()
    }
  }, [dispatch])

  const joinRoom = useCallback((id: string) => {
    wsService.send({ type: 'JOIN_ROOM', payload: { roomId: id } })
  }, [])

  const makeMove = useCallback(
    (cellIndex: number) => {
      if (!roomId) return
      wsService.send({ type: 'MAKE_MOVE', payload: { roomId, cellIndex } })
    },
    [roomId],
  )

  const rematch = useCallback(() => {
    if (!roomId) return
    wsService.send({ type: 'REMATCH', payload: { roomId } })
  }, [roomId])

  const leaveRoom = useCallback(() => {
    wsService.disconnect()
    dispatch(resetRoom())
  }, [dispatch])

  return {
    roomId,
    playerMark,
    gameStatus,
    isMyTurn,
    joinRoom,
    makeMove,
    rematch,
    leaveRoom,
  }
}
