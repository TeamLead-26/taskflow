// - Defines TypeScript types related to API errors.

// - `ApiErrorCode`: Lists known error codes that the UI can handle.
export type ApiErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'ACCOUNT_PENDING'
  | 'ACCOUNT_REJECTED'
  | 'EMAIL_ALREADY_EXISTS'
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NETWORK_ERROR'
  | 'UNKNOWN'

// - `ApiErrorBody`: Defines the structure of an API error response, including `code` and `message`.
export interface ApiErrorBody {
  code?: string
  message?: string
}
