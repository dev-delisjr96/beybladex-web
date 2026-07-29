import { useRef, useState } from 'react'
import { cx } from './cx'
import styles from './Tabs.module.scss'

// Section 11.4 Segmented Control, generalized to an N-item ARIA tablist.
// variant='base' -> teal thumb (Base Line), variant='cx' -> magenta thumb (CX Line) — Section 3.4.
export function Tabs({ items = [], value, onChange, variant = 'base', error = false, loading = false, disabled = false, className }) {
  const tabRefs = useRef({})
  const [hoveredValue, setHoveredValue] = useState(null)
  const [pressedValue, setPressedValue] = useState(null)

  function focusTabAt(index) {
    const enabledItems = items.filter((item) => !item.disabled)
    if (enabledItems.length === 0) return
    const target = enabledItems[(index + enabledItems.length) % enabledItems.length]
    tabRefs.current[target.value]?.focus()
    onChange?.(target.value)
  }

  function handleKeyDown(event, currentIndex) {
    if (disabled) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      focusTabAt(currentIndex + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      focusTabAt(currentIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTabAt(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTabAt(items.length - 1)
    }
  }

  return (
    <div
      role="tablist"
      className={cx(
        styles.tablist,
        variant === 'cx' && styles.cx,
        error && styles.error,
        loading && styles.loading,
        disabled && styles.disabled,
        className,
      )}
      aria-invalid={error || undefined}
      aria-busy={loading || undefined}
      aria-disabled={disabled || undefined}
    >
      {items.map((item, index) => {
        const isSelected = item.value === value
        const isDisabled = disabled || item.disabled || loading

        return (
          <button
            key={item.value}
            ref={(node) => {
              tabRefs.current[item.value] = node
            }}
            type="button"
            role="tab"
            id={`tab-${item.value}`}
            aria-selected={isSelected}
            aria-controls={`tabpanel-${item.value}`}
            tabIndex={isSelected ? 0 : -1}
            disabled={isDisabled}
            className={cx(styles.tab, isSelected && styles.selected)}
            data-hovered={hoveredValue === item.value}
            data-pressed={pressedValue === item.value}
            onPointerEnter={() => setHoveredValue(item.value)}
            onPointerLeave={() => {
              setHoveredValue(null)
              setPressedValue(null)
            }}
            onPointerDown={() => setPressedValue(item.value)}
            onPointerUp={() => setPressedValue(null)}
            onClick={() => {
              if (!isDisabled) onChange?.(item.value)
            }}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
