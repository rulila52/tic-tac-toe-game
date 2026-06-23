import type { WsClientMessage, WsServerMessage } from '../types'

// ── Logger ─────────────────────────────────────────────────────────────────
const log = {
  info: (...args: unknown[]) => {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info('[WsService]', ...args)
    }
  },
  error: (...args: unknown[]) => {
    // eslint-disable-next-line no-console
    console.error('[WsService]', ...args)
  },
}

// ── Types ──────────────────────────────────────────────────────────────────
type MessageHandler = (msg: WsServerMessage) => void
type StatusHandler = (status: 'connected' | 'disconnected' | 'error') => void

const WS_URL = import.meta.env.VITE_WS_URL as string | undefined

const RECONNECT_DELAY_MS = 2000
const MAX_RECONNECT_ATTEMPTS = 5

// ── WsService Class ────────────────────────────────────────────────────────
class WsService {
  private ws: WebSocket | null = null
  private messageHandlers = new Set<MessageHandler>()
  private statusHandlers = new Set<StatusHandler>()
  private reconnectAttempts = 0
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private intentionalClose = false

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) return

    const url = WS_URL ?? 'ws://localhost:3001'
    this.intentionalClose = false
    this.ws = new WebSocket(url)
    log.info('Connecting to', url)

    this.ws.onopen = () => {
      log.info('Connected')
      this.reconnectAttempts = 0
      this.notifyStatus('connected')
    }

    this.ws.onmessage = (event: MessageEvent<unknown>) => {
      try {
        const raw: unknown = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        const msg = raw as WsServerMessage
        this.messageHandlers.forEach((h) => {
          h(msg)
        })
      } catch (err) {
        log.error('Failed to parse message', err)
      }
    }

    this.ws.onclose = () => {
      log.info('Disconnected')
      this.notifyStatus('disconnected')
      if (!this.intentionalClose) {
        this.scheduleReconnect()
      }
    }

    this.ws.onerror = () => {
      log.error('WebSocket error')
      this.notifyStatus('error')
    }
  }

  disconnect(): void {
    this.intentionalClose = true
    this.clearReconnectTimer()
    this.ws?.close()
    this.ws = null
  }

  send(msg: WsClientMessage): void {
    if (this.ws?.readyState !== WebSocket.OPEN) {
      log.error('Cannot send — not connected')
      return
    }
    this.ws.send(JSON.stringify(msg))
  }

  onMessage(handler: MessageHandler): () => void {
    this.messageHandlers.add(handler)
    return () => this.messageHandlers.delete(handler)
  }

  onStatus(handler: StatusHandler): () => void {
    this.statusHandlers.add(handler)
    return () => this.statusHandlers.delete(handler)
  }

  private notifyStatus(status: 'connected' | 'disconnected' | 'error'): void {
    this.statusHandlers.forEach((h) => {
      h(status)
    })
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      log.error('Max reconnect attempts reached')
      return
    }
    this.reconnectAttempts++
    log.info(
      `Reconnecting in ${String(RECONNECT_DELAY_MS)}ms (attempt ${String(this.reconnectAttempts)})`,
    )
    this.reconnectTimer = setTimeout(() => {
      this.connect()
    }, RECONNECT_DELAY_MS)
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }
}

// Singleton
export const wsService = new WsService()
