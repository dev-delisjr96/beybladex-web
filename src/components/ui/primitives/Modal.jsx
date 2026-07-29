import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './Button'
import { cx } from './cx'
import styles from './Modal.module.scss'

// Section 11.6 Cards & Panels — Modal/dialog
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  variant = 'default',
  loading = false,
  disabled = false,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className,
}) {
  const dialogRef = useRef(null)
  const previouslyFocused = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    previouslyFocused.current = document.activeElement
    dialogRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape' && closeOnEscape && !disabled) {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus()
      }
    }
  }, [open, closeOnEscape, disabled, onClose])

  if (!open) return null

  return createPortal(
    <div
      className={styles.overlay}
      onClick={() => {
        if (closeOnBackdropClick && !disabled) onClose?.()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-busy={loading || undefined}
        aria-disabled={disabled || undefined}
        data-variant={variant}
        tabIndex={-1}
        className={cx(
          styles.modal,
          variant === 'selected' && styles.selected,
          variant === 'error' && styles.error,
          disabled && styles.disabled,
          className,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <Button
          type="button"
          variant="ghost"
          className={styles.closeButton}
          onClick={() => onClose?.()}
          disabled={disabled}
          aria-label="Close dialog"
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Button>
        {title && (
          <h2 id="modal-title" className={styles.title}>
            {title}
          </h2>
        )}
        <div className={styles.body}>{children}</div>
        {loading && (
          <div className={styles.loadingOverlay} aria-hidden="true">
            <span className={styles.spinner} />
          </div>
        )}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

export default Modal
