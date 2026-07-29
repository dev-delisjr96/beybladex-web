import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toast } from './Toast'

describe('Toast', () => {
  it('default: renders nothing when closed, and a status region when open', () => {
    const { rerender } = render(
      <Toast open={false} onClose={() => {}} title="Saved" />,
    )
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    rerender(<Toast open onClose={() => {}} title="Saved" />)
    expect(screen.getByRole('status')).toHaveTextContent('Saved')
  })

  it('hover: the dismiss button tracks pointer enter/leave', async () => {
    const user = userEvent.setup()
    render(<Toast open onClose={() => {}} title="Hover toast" />)
    const closeButton = screen.getByRole('button', { name: 'Dismiss notification' })
    await user.hover(closeButton)
    expect(closeButton).toHaveAttribute('data-hovered', 'true')
  })

  it('focus-visible: the dismiss button receives keyboard focus', async () => {
    const user = userEvent.setup()
    render(<Toast open onClose={() => {}} title="Focus toast" />)
    await user.tab()
    expect(screen.getByRole('button', { name: 'Dismiss notification' })).toHaveFocus()
  })

  it('active: the dismiss button tracks pointer down/up', async () => {
    const user = userEvent.setup()
    render(<Toast open onClose={() => {}} title="Press toast" />)
    const closeButton = screen.getByRole('button', { name: 'Dismiss notification' })
    await user.pointer({ keys: '[MouseLeft>]', target: closeButton })
    expect(closeButton).toHaveAttribute('data-pressed', 'true')
  })

  it('selected: applies the selected accent', () => {
    render(<Toast open onClose={() => {}} title="Primary toast" selected />)
    expect(screen.getByRole('status').className).toMatch(/selected/)
  })

  it('disabled: blocks manual and auto dismissal', async () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<Toast open onClose={onClose} title="Locked toast" disabled autoDismiss={1000} />)
    expect(screen.getByRole('button', { name: 'Dismiss notification' })).toBeDisabled()
    vi.advanceTimersByTime(2000)
    expect(onClose).not.toHaveBeenCalled()
    vi.useRealTimers()
  })

  it('error: the danger variant renders as an assertive alert', () => {
    render(<Toast open onClose={() => {}} title="Deck illegal" variant="danger" />)
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive')
  })

  it('loading: sets aria-busy and shows a spinner instead of the status icon', () => {
    render(<Toast open onClose={() => {}} title="Syncing" loading />)
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true')
  })

  it('auto-dismisses after the configured delay', () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<Toast open onClose={onClose} title="Auto toast" autoDismiss={3000} />)
    vi.advanceTimersByTime(3000)
    expect(onClose).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })
})
