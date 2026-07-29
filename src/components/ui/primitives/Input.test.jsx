import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('default: renders an enabled textbox with a label', () => {
    render(<Input label="Build name" />)
    const input = screen.getByLabelText('Build name')
    expect(input).toBeEnabled()
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('hover: tracks pointer enter/leave on the control', async () => {
    const user = userEvent.setup()
    render(<Input label="Hover field" />)
    const input = screen.getByLabelText('Hover field')
    const control = input.parentElement
    await user.hover(control)
    expect(control).toHaveAttribute('data-hovered', 'true')
    await user.unhover(control)
    expect(control).toHaveAttribute('data-hovered', 'false')
  })

  it('focus-visible: tracks focus/blur on the text field', async () => {
    const user = userEvent.setup()
    render(<Input label="Focus field" />)
    const input = screen.getByLabelText('Focus field')
    await user.click(input)
    expect(input.parentElement).toHaveAttribute('data-focused', 'true')
    await user.tab()
    expect(input.parentElement).toHaveAttribute('data-focused', 'false')
  })

  it('active: tracks pointer down/up on the control', async () => {
    const user = userEvent.setup()
    render(<Input label="Press field" />)
    const control = screen.getByLabelText('Press field').parentElement
    await user.pointer({ keys: '[MouseLeft>]', target: control })
    expect(control).toHaveAttribute('data-pressed', 'true')
    await user.pointer({ keys: '[/MouseLeft]', target: control })
    expect(control).toHaveAttribute('data-pressed', 'false')
  })

  it('selected: highlights the control via the selected prop', () => {
    render(<Input label="Selected field" selected />)
    expect(screen.getByLabelText('Selected field').parentElement.className).toMatch(/selected/)
  })

  it('disabled: prevents typing', async () => {
    const user = userEvent.setup()
    render(<Input label="Disabled field" disabled />)
    const input = screen.getByLabelText('Disabled field')
    expect(input).toBeDisabled()
    await user.type(input, 'hello')
    expect(input).toHaveValue('')
  })

  it('error: exposes aria-invalid and renders the error message', () => {
    render(<Input label="Deck name" error errorMessage="Name is required" />)
    const input = screen.getByLabelText('Deck name')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Name is required')
  })

  it('loading: sets aria-busy on the field', () => {
    render(<Input label="Checking field" loading />)
    expect(screen.getByLabelText('Checking field')).toHaveAttribute('aria-busy', 'true')
  })
})
