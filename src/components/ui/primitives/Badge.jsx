import { useState } from 'react'
import { cx } from './cx'
import styles from './Badge.module.scss'

// Section 11.11 Tags & Badges. variant='tag' is the filled generic tag;
// variant='generation' is the outline-only Base/CX generation badge.
export function Badge({
  children,
  variant = 'tag',
  accent = 'neutral',
  selected = false,
  disabled = false,
  error = false,
  loading = false,
  onClick,
  className,
  ...rest
}) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const interactive = typeof onClick === 'function'
  const Tag = interactive ? 'button' : 'span'

  const sharedClassName = cx(
    styles.badge,
    styles[variant],
    styles[accent],
    selected && styles.selected,
    error && styles.error,
    loading && styles.loading,
    interactive && styles.interactive,
    className,
  )

  if (interactive) {
    return (
      <Tag
        type="button"
        className={sharedClassName}
        disabled={disabled || loading}
        aria-pressed={selected}
        aria-invalid={error || undefined}
        aria-busy={loading || undefined}
        data-hovered={hovered}
        data-pressed={pressed}
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false)
          setPressed(false)
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        {...rest}
      >
        {children}
      </Tag>
    )
  }

  return (
    <Tag
      className={sharedClassName}
      aria-disabled={disabled || undefined}
      aria-invalid={error || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Badge
