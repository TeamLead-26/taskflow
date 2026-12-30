import axios from 'axios'
import type { ApiErrorCode } from '../types/api'

// api-error.ts
// **Purpose:** Centralizes API error handling and provides consistent error identification.
// **Why?** Keeps error handling consistent and makes it easier to identify and handle different error types across the application.


// - **ApiError:** Custom error class that extends JavaScript's `Error` and adds `status` and `code`.
export class ApiError extends Error {
  readonly status: number
  readonly code: ApiErrorCode

  constructor(message: string, status: number, code: ApiErrorCode) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

// - **isApiError():** Checks whether an error is an instance of `ApiError` using `instanceof`.
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

// - **isAbortError():** Detects intentionally cancelled requests to avoid treating them as actual failures.
export function isAbortError(error: unknown): boolean {
  return axios.isCancel(error) || (error instanceof DOMException && error.name === 'AbortError')
}
