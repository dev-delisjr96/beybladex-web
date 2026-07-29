import { forwardRef, useId, useState } from 'react'
import { cx } from './cx'
import styles from './Input.module.scss'

// Section 11.7 Form Controls — Search & Dropdown (input variant)
export const Input = forwardRef(function Input(
  {
    label,
    error = false,
    errorMessage,
    loading = false,
    disabled = false,
    selected = false,
    leadingIcon = null,
    id,
    className,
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
  const generatedId = useId()
  const inputId = id ?? generatedId
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [focused, setFocused] = useState(false)
  const hasError = Boolean(error)
  const errorId = hasError && errorMessage ? `${inputId}-error` : undefined

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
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
        {leadingIcon && (
          <span className={styles.icon} aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={errorId}
          aria-busy={loading || undefined}
          onFocus={(event) => {
            setFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setFocused(false)
            onBlur?.(event)
          }}
          {...rest}
        />
        {loading && <span className={styles.spinner} aria-hidden="true" />}
      </div>
      {hasError && errorMessage && (
        <p id={errorId} className={styles.errorMessage} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  )
})

export default Input
