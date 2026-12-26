import { useId, type ComponentProps, type ReactNode } from 'react'

// - Creates a reusable and labelled input field.

// - ComponentProps<'input'> inherits native HTML input props.
export interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
  hint?: string //- hint displays helpful instructions.
  endAdornment?: ReactNode //- ReactNode allows different content inside endAdornment.
}


export function TextField({ label, error, hint, endAdornment, id, className = '', ...inputProps }: TextFieldProps) {
  const generatedId = useId() //- useId() generates a unique ID for accessibility.
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <div>
      <label htmlFor={inputId} className="block font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`block h-10 w-full rounded-lg border bg-surface px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary sm:text-body ${
            error ? 'border-danger-ink' : 'border-field-border'
          } ${endAdornment ? 'pr-11' : ''} ${className}`}
          {...inputProps}
        />
        {endAdornment && <div className="absolute inset-y-0 right-0 flex items-center pr-1">{endAdornment}</div>}
      </div>
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-danger-ink">
          {error}
        </p>
      )}
    </div>
  )
}
