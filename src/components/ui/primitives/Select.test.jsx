import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from './Select'

const options = [
  { value: 'base', label: 'Base' },
  { value: 'cx', label: 'CX' },
]

describe('Select', () => {
  it('default: renders an enabled combobox with a label', () => {
    render(<Select label="Generation" options={options} />)
    const select = screen.getByLabelText('Generation')
    expect(select).toBeEnabled()
    expect(select).not.toHaveAttribute('aria-invalid')
  })

  it('hover: tracks pointer enter/leave on the control', async () => {
    const user = userEvent.setup()
    render(<Select label="Hover field" options={options} />)
    const control = screen.getByLabelText('Hover field').parentElement
    await user.hover(control)
    expect(control).toHaveAttribute('data-hovered', 'true')
    await user.unhover(control)
    expect(control).toHaveAttribute('data-hovered', 'false')
  })

  it('focus-visible: tracks focus/blur on the control', async () => {
    const user = userEvent.setup()
    render(<Select label="Focus field" options={options} />)
    const select = screen.getByLabelText('Focus field')
    await user.click(select)
    expect(select.parentElement).toHaveAttribute('data-focused', 'true')
    await user.tab()
    expect(select.parentElement).toHaveAttribute('data-focused', 'false')
  })

  it('active: tracks pointer down/up on the control', async () => {
    const user = userEvent.setup()
    render(<Select label="Press field" options={options} />)
    const control = screen.getByLabelText('Press field').parentElement
    await user.pointer({ keys: '[MouseLeft>]', target: control })
    expect(control).toHaveAttribute('data-pressed', 'true')
    await user.pointer({ keys: '[/MouseLeft]', target: control })
    expect(control).toHaveAttribute('data-pressed', 'false')
  })

  it('selected: highlights the control via the selected prop', () => {
    render(<Select label="Selected field" options={options} selected />)
    expect(screen.getByLabelText('Selected field').parentElement.className).toMatch(/selected/)
  })

  it('disabled: blocks value changes', () => {
    render(<Select label="Disabled field" options={options} disabled />)
    expect(screen.getByLabelText('Disabled field')).toBeDisabled()
  })

  it('error: exposes aria-invalid and renders the error message', () => {
    render(<Select label="Rule set" options={options} error errorMessage="Choose a rule set" />)
    const select = screen.getByLabelText('Rule set')
    expect(select).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Choose a rule set')
  })

  it('loading: disables the control and sets aria-busy', () => {
    render(<Select label="Loading field" options={options} loading />)
    const select = screen.getByLabelText('Loading field')
    expect(select).toHaveAttribute('aria-busy', 'true')
    expect(select).toBeDisabled()
  })
})
