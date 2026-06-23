import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { gameSlice } from '../../store/slices/gameSlice'
import { GameBoard } from './GameBoard'

function makeStore(partial?: Parameters<typeof gameSlice.reducer>[0]) {
  return configureStore({
    reducer: { game: gameSlice.reducer },
    preloadedState: partial !== undefined ? { game: partial } : undefined,
  })
}

describe('GameBoard', () => {
  it('renders 9 cells', () => {
    render(
      <Provider store={makeStore()}>
        <GameBoard onCellClick={vi.fn()} />
      </Provider>,
    )
    expect(screen.getAllByRole('button')).toHaveLength(9)
  })
})
