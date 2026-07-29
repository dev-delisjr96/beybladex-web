import { forwardRef, useId, useState } from 'react'
import { cx } from './cx'
import styles from './Select.module.scss'

// Section 11.7 Form Controls — Dropdown/select
export const Select = forwardRef(function Select(
  {
    label,
    options = [],
    placeholder = 'Select…',
    error = false,
    errorMessage,
    loading = false,
    disabled = false,
    selected = false,
    id,
    className,
    value,
    defaultValue,
    onFocus,
    onBlur,
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    ...rest
  },
  ref,
) {
  // Uncontrolled usage with neither `value` nor `defaultValue` starts on the
  // disabled placeholder option instead of silently landing on the first real option.
  const isUncontrolled = value === undefined && defaultValue === undefined
  const generatedId = useId()
  const selectId = id ?? generatedId
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [focused, setFocused] = useState(false)
  const hasError = Boolean(error)
  const errorId = hasError && errorMessage ? `${selectId}-error` : undefined

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label className={styles.label} htmlFor={selectId}>
          {label}
        </label>
      )}
      <div
        className={cx(
          styles.control,
          hasError && styles.error,
          selected && styles.selected,
          disabled && styles.disabled,
          loading && styles.loading,
        )}
        data-hovered={hovered}
        data-pressed={pressed}
        data-focused={focused}
        onPointerEnter={(event) => {
          setHovered(true)
          onPointerEnter?.(event)
        }}
        onPointerLeave={(event) => {
          setHovered(false)
          setPressed(false)
          onPointerLeave?.(event)
        }}
        onPointerDown={(event) => {
          setPressed(true)
          onPointerDown?.(event)
        }}
        onPointerUp={(event) => {
          setPressed(false)
          onPointerUp?.(event)
        }}
      >
        <select
          ref={ref}
          id={selectId}
          className={styles.select}
          disabled={disabled || loading}
          aria-invalid={hasError || undefined}
          aria-describedby={errorId}
          aria-busy={loading || undefined}
          value={value}
          defaultValue={isUncontrolled ? '' : defaultValue}
          onFocus={(event) => {
            setFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setFocused(false)
            onBlur?.(event)
          }}
          {...rest}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {loading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : (
          <svg className={styles.chevron} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
            <path
              d="M4 6l4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      {hasError && errorMessage && (
        <p id={errorId} className={styles.errorMessage} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  )
})

export default Select
