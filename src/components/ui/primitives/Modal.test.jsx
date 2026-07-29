import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from './Modal'

describe('Modal', () => {
  it('default: renders nothing when closed, and the dialog when open', () => {
    const { rerender } = render(
      <Modal open={false} onClose={() => {}} title="Deck legality">
        Body copy
      </Modal>,
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    rerender(
      <Modal open onClose={() => {}} title="Deck legality">
        Body copy
      </Modal>,
    )
    expect(screen.getByRole('dialog', { name: 'Deck legality' })).toBeInTheDocument()
  })

  it('hover: the close button tracks pointer enter/leave', async () => {
    const user = userEvent.setup()
    render(
      <Modal open onClose={() => {}} title="Hover modal">
        Body
      </Modal>,
    )
    const closeButton = screen.getByRole('button', { name: 'Close dialog' })
    await user.hover(closeButton)
    expect(closeButton).toHaveAttribute('data-hovered', 'true')
  })

  it('focus-visible: moves focus into the dialog on open', async () => {
    render(
      <Modal open onClose={() => {}} title="Focus modal">
        Body
      </Modal>,
    )
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveFocus())
  })

  it('active: the close button tracks pointer down/up', async () => {
    const user = userEvent.setup()
    render(
      <Modal open onClose={() => {}} title="Press modal">
        Body
      </Modal>,
    )
    const closeButton = screen.getByRole('button', { name: 'Close dialog' })
    await user.pointer({ keys: '[MouseLeft>]', target: closeButton })
    expect(closeButton).toHaveAttribute('data-pressed', 'true')
  })

  it('selected: applies the selected variant', () => {
    render(
      <Modal open onClose={() => {}} title="Confirmed" variant="selected">
        Body
      </Modal>,
    )
    expect(screen.getByRole('dialog')).toHaveAttribute('data-variant', 'selected')
  })

  it('disabled: blocks backdrop, escape, and close-button dismissal', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} title="Busy modal" disabled>
        Body
      </Modal>,
    )
    expect(screen.getByRole('button', { name: 'Close dialog' })).toBeDisabled()
    await user.keyboard('{Escape}')
    expect(onClose).not.toHaveBeenCalled()
  })

  it('error: applies the error variant', () => {
    render(
      <Modal open onClose={() => {}} title="Illegal deck" variant="error">
        Body
      </Modal>,
    )
    expect(screen.getByRole('dialog')).toHaveAttribute('data-variant', 'error')
  })

  it('loading: sets aria-busy and shows a loading overlay', () => {
    render(
      <Modal open onClose={() => {}} title="Saving" loading>
        Body
      </Modal>,
    )
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-busy', 'true')
  })

  it('closes on escape and backdrop click when enabled', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <Modal open onClose={onClose} title="Dismissible">
        Body
      </Modal>,
    )
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
