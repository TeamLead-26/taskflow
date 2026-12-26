import { z } from 'zod'

// - Defines form validation schemas using Zod.

// - `emailField`: Provides reusable email validation rules.
const emailField = z
  .string()
  .trim()
  .min(1, 'Enter your work email.')
  .pipe(z.email('Enter a valid email address.'))

// - `loginSchema`: Validates login email and password fields.
export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Enter your password.'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

// - `requestAccessSchema`: Validates full name, email, password, and password confirmation.
export const requestAccessSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name.').max(100, 'Use 100 characters or fewer.'),
    email: emailField,
    password: z.string().min(8, 'Use at least 8 characters.').max(64, 'Use 64 characters or fewer.'),
    confirmPassword: z.string().min(1, 'Confirm your password.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

export type RequestAccessFormValues = z.infer<typeof requestAccessSchema>
