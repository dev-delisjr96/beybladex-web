import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs } from './Tabs'

const items = [
  { value: 'base', label: 'Base' },
  { value: 'cx', label: 'CX' },
]

describe('Tabs', () => {
  it('default: renders an ARIA tablist with the given tabs', () => {
    render(<Tabs items={items} value="base" onChange={() => {}} />)
    expect(screen.getByRole('tablist')).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(2)
  })

  it('hover: tracks pointer enter/leave per tab', async () => {
    const user = userEvent.setup()
    render(<Tabs items={items} value="base" onChange={() => {}} />)
    const cxTab = screen.getByRole('tab', { name: 'CX' })
    await user.hover(cxTab)
    expect(cxTab).toHaveAttribute('data-hovered', 'true')
    await user.unhover(cxTab)
    expect(cxTab).toHaveAttribute('data-hovered', 'false')
  })

  it('focus-visible: arrow keys move roving focus between tabs', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Tabs items={items} value="base" onChange={onChange} />)
    screen.getByRole('tab', { name: 'Base' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenCalledWith('cx')
  })

  it('active: tracks pointer down/up per tab', async () => {
    const user = userEvent.setup()
    render(<Tabs items={items} value="base" onChange={() => {}} />)
    const baseTab = screen.getByRole('tab', { name: 'Base' })
    await user.pointer({ keys: '[MouseLeft>]', target: baseTab })
    expect(baseTab).toHaveAttribute('data-pressed', 'true')
    await user.pointer({ keys: '[/MouseLeft]', target: baseTab })
    expect(baseTab).toHaveAttribute('data-pressed', 'false')
  })

  it('selected: marks the active tab via aria-selected', () => {
    render(<Tabs items={items} value="cx" onChange={() => {}} />)
    expect(screen.getByRole('tab', { name: 'CX' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Base' })).toHaveAttribute('aria-selected', 'false')
  })

  it('disabled: blocks selection changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Tabs items={items} value="base" onChange={onChange} disabled />)
    await user.click(screen.getByRole('tab', { name: 'CX' }))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('error: exposes aria-invalid on the tablist', () => {
    render(<Tabs items={items} value="base" onChange={() => {}} error />)
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-invalid', 'true')
  })

  it('loading: exposes aria-busy and disables every tab', () => {
    render(<Tabs items={items} value="base" onChange={() => {}} loading />)
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-busy', 'true')
    for (const tab of screen.getAllByRole('tab')) {
      expect(tab).toBeDisabled()
    }
  })
})
