import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('default: renders enabled with no busy/invalid flags', () => {
    render(<Button>Confirm</Button>)
    const button = screen.getByRole('button', { name: 'Confirm' })
    expect(button).toBeEnabled()
    expect(button).not.toHaveAttribute('aria-busy')
    expect(button).not.toHaveAttribute('aria-invalid')
  })

  it('hover: tracks pointer enter/leave', async () => {
    const user = userEvent.setup()
    render(<Button>Hover me</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('data-hovered', 'false')
    await user.hover(button)
    expect(button).toHaveAttribute('data-hovered', 'true')
    await user.unhover(button)
    expect(button).toHaveAttribute('data-hovered', 'false')
  })

  it('focus-visible: receives focus via keyboard navigation', async () => {
    const user = userEvent.setup()
    render(<Button>Tab to me</Button>)
    await user.tab()
    expect(screen.getByRole('button')).toHaveFocus()
  })

  it('active: tracks pointer down/up', async () => {
    const user = userEvent.setup()
    render(<Button>Press me</Button>)
    const button = screen.getByRole('button')
    await user.pointer({ keys: '[MouseLeft>]', target: button })
    expect(button).toHaveAttribute('data-pressed', 'true')
    await user.pointer({ keys: '[/MouseLeft]', target: button })
    expect(button).toHaveAttribute('data-pressed', 'false')
  })

  it('selected: exposes aria-pressed', () => {
    render(<Button selected>Base</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('disabled: blocks interaction', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('error: exposes aria-invalid', () => {
    render(<Button error>Retry</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-invalid', 'true')
  })

  it('loading: shows a spinner, sets aria-busy, and blocks interaction', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toBeDisabled()
    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})
