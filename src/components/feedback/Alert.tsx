import type { ReactNode } from 'react'

// Reusable component for displaying messages.

interface AlertProps {
  variant?: 'error' | 'warning' | 'success' | 'info'
  children: ReactNode
}

const styles = {
  error: 'border-danger-ink/30 bg-danger-bg text-danger-ink',
  warning: 'border-warning-ink/30 bg-warning-bg text-warning-ink',
  success: 'border-success-ink/30 bg-success-bg text-success-ink',
  info: 'border-line bg-surface text-muted-strong',
} as const

export function Alert({ variant = 'error', children }: AlertProps) {
  
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border px-3 py-2 ${styles[variant]}`}
    >
      {children}
    </div>
  )
}
