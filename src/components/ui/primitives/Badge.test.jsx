import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Badge } from './Badge'

describe('Badge', () => {
  it('default: renders a static tag as a span', () => {
    render(<Badge>Legal</Badge>)
    const badge = screen.getByText('Legal')
    expect(badge.tagName).toBe('SPAN')
  })

  it('hover: an interactive badge tracks pointer enter/leave', async () => {
    const user = userEvent.setup()
    render(<Badge onClick={() => {}}>Base</Badge>)
    const badge = screen.getByRole('button', { name: 'Base' })
    await user.hover(badge)
    expect(badge).toHaveAttribute('data-hovered', 'true')
    await user.unhover(badge)
    expect(badge).toHaveAttribute('data-hovered', 'false')
  })

  it('focus-visible: an interactive badge receives keyboard focus', async () => {
    const user = userEvent.setup()
    render(<Badge onClick={() => {}}>CX</Badge>)
    await user.tab()
    expect(screen.getByRole('button', { name: 'CX' })).toHaveFocus()
  })

  it('active: an interactive badge tracks pointer down/up', async () => {
    const user = userEvent.setup()
    render(<Badge onClick={() => {}}>Press</Badge>)
    const badge = screen.getByRole('button', { name: 'Press' })
    await user.pointer({ keys: '[MouseLeft>]', target: badge })
    expect(badge).toHaveAttribute('data-pressed', 'true')
    await user.pointer({ keys: '[/MouseLeft]', target: badge })
    expect(badge).toHaveAttribute('data-pressed', 'false')
  })

  it('selected: an interactive badge exposes aria-pressed', () => {
    render(
      <Badge onClick={() => {}} selected>
        Filter
      </Badge>,
    )
    expect(screen.getByRole('button', { name: 'Filter' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('disabled: an interactive badge blocks clicks', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Badge onClick={onClick} disabled>
        Banned
      </Badge>,
    )
    const badge = screen.getByRole('button', { name: 'Banned' })
    expect(badge).toBeDisabled()
    await user.click(badge)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('error: exposes aria-invalid on a static badge', () => {
    render(<Badge error>Illegal</Badge>)
    expect(screen.getByText('Illegal')).toHaveAttribute('aria-invalid', 'true')
  })

  it('loading: exposes aria-busy on a static badge', () => {
    render(<Badge loading>Syncing</Badge>)
    expect(screen.getByText('Syncing')).toHaveAttribute('aria-busy', 'true')
  })
})
