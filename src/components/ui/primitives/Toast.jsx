import { useEffect } from 'react'
import { Button } from './Button'
import { cx } from './cx'
import styles from './Toast.module.scss'

// Semantic colors — Section 3.5
const ICONS = {
  success: '✓',
  warning: '!',
  danger: '✕',
  info: 'i',
}

export function Toast({
  open,
  onClose,
  variant = 'info',
  title,
  description,
  loading = false,
  disabled = false,
  selected = false,
  autoDismiss,
  action,
  className,
}) {
  useEffect(() => {
    if (!open || !autoDismiss || disabled) return undefined
    const timer = setTimeout(() => onClose?.(), autoDismiss)
    return () => clearTimeout(timer)
  }, [open, autoDismiss, disabled, onClose])

  if (!open) return null

  const isAssertive = variant === 'danger'

  return (
    <div
      role={isAssertive ? 'alert' : 'status'}
      aria-live={isAssertive ? 'assertive' : 'polite'}
      aria-busy={loading || undefined}
      data-variant={variant}
      className={cx(styles.toast, styles[variant], selected && styles.selected, disabled && styles.disabled, className)}
    >
      <span className={styles.icon} aria-hidden="true">
        {loading ? <span className={styles.spinner} /> : ICONS[variant]}
      </span>
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action}
      <Button
        type="button"
        variant="ghost"
        className={styles.closeButton}
        disabled={disabled}
        onClick={() => onClose?.()}
        aria-label="Dismiss notification"
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </Button>
    </div>
  )
}

export default Toast
