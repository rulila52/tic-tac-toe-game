import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cell } from './Cell'

describe('Cell', () => {
  it('renders an empty cell', () => {
    render(<Cell value={null} index={0} isWinning={false} disabled={false} onClick={vi.fn()} />)
    expect(screen.getByRole('button', { name: /cell 0, empty/i })).toBeInTheDocument()
  })

  it('renders X mark', () => {
    render(<Cell value="X" index={1} isWinning={false} disabled={false} onClick={vi.fn()} />)
    expect(screen.getByRole('button', { name: /cell 1, X/i })).toBeDisabled()
  })

  it('renders O mark', () => {
    render(<Cell value="O" index={2} isWinning={false} disabled={false} onClick={vi.fn()} />)
    expect(screen.getByRole('button', { name: /cell 2, O/i })).toBeDisabled()
  })

  it('calls onClick with index when clicked', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Cell value={null} index={4} isWinning={false} disabled={false} onClick={handleClick} />)
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledWith(4)
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Cell value={null} index={0} isWinning={false} disabled={true} onClick={handleClick} />)
    await user.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })
})
