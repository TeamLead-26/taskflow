import { isApiError } from './api-error'

// **Purpose:** Converts authentication errors into clear, user-friendly feedback messages.
// **Why?** Centralizes authentication error messages and keeps error handling separate from UI components.


// - **Feedback Interface:** Defines a consistent structure for feedback messages (`variant` and `message`).
export interface Feedback {
  variant: 'error' | 'warning'
  message: string
}

// - **GENERIC:** Provides a default message for unknown errors.
const GENERIC: Feedback = { variant: 'error', message: 'Something went wrong. Try again.' }

// - **getLoginFeedback():** Maps login error codes to appropriate messages.
export function getLoginFeedback(error: unknown): Feedback {
  if (!isApiError(error)) return GENERIC

  switch (error.code) {
    case 'INVALID_CREDENTIALS':
      return { variant: 'error', message: 'Incorrect email or password.' }
    case 'ACCOUNT_PENDING':
      return { variant: 'warning', message: 'Your request is still waiting for approval by a Team Lead.' }
    case 'ACCOUNT_REJECTED':
      return { variant: 'error', message: 'Your access request was not approved. Contact your Team Lead.' }
    case 'NETWORK_ERROR':
      return { variant: 'error', message: error.message }
    default:
      return GENERIC
  }
}

// - **getRequestAccessFeedback():** Handles errors related to access requests.
export function getRequestAccessFeedback(error: unknown): Feedback {
  if (isApiError(error) && error.code === 'NETWORK_ERROR') return { variant: 'error', message: error.message }
  return GENERIC
}
