import { forwardRef, useState } from 'react'
import { cx } from './cx'
import styles from './Button.module.scss'

// Section 11.3 Buttons
const VARIANT_CLASS = {
  primary: styles.primary,
  secondary: styles.secondary,
  'secondary-cx': styles.secondaryCx,
  ghost: styles.ghost,
  destructive: styles.destructive,
}

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    type = 'button',
    selected = false,
    error = false,
    loading = false,
    disabled = false,
    iconLeft = null,
    className,
    onPointerEnter,
    onPointerLeave,
    onPointerDown,
    onPointerUp,
    ...rest
  },
  ref,
) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        styles.button,
        VARIANT_CLASS[variant],
        selected && styles.selected,
        error && styles.error,
        loading && styles.loading,
        className,
      )}
      disabled={isDisabled}
      aria-pressed={selected}
      aria-invalid={error || undefined}
      aria-busy={loading || undefined}
      data-hovered={hovered}
      data-pressed={pressed}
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
      {...rest}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {!loading && iconLeft}
      {children}
    </button>
  )
})

export default Button
