import axios, { type AxiosInstance } from 'axios'
import { ApiError } from './api-error'
import { env } from './env'
import { tokenStorage } from './token-storage'
import type { ApiErrorBody, ApiErrorCode } from '../types/api'

// **Purpose:** Centralizes Axios configuration and HTTP request/response handling.
// **Why?** Avoids duplicated HTTP configuration and provides consistent API communication and error handling.

let unauthorizedHandler: (() => void) | null = null

// - **setUnauthorizedHandler():** Registers a callback for handling expired or invalid sessions.
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler
}

const KNOWN_CODES: readonly ApiErrorCode[] = [
  'INVALID_CREDENTIALS',
  'ACCOUNT_PENDING',
  'ACCOUNT_REJECTED',
  'EMAIL_ALREADY_EXISTS',
  'VALIDATION_ERROR',
  'UNAUTHORIZED',
  'FORBIDDEN',
]

function toErrorCode(status: number, code: string | undefined): ApiErrorCode {
  const known = KNOWN_CODES.find((candidate) => candidate === code)
  if (known) return known
  if (status === 401) return 'UNAUTHORIZED'
  if (status === 403) return 'FORBIDDEN'
  return 'UNKNOWN'
}

interface ClientOptions {
  
  signOutOnUnauthorized: boolean
}

// - **createClient():** Creates configured Axios instances with shared settings.
function createClient({ signOutOnUnauthorized }: ClientOptions): AxiosInstance {
  const client = axios.create({
    baseURL: env.apiUrl,
    
    withCredentials: env.authMode === 'cookie',
    timeout: 15_000,
    headers: { Accept: 'application/json' },
  })

//   - **Request Interceptor:** Automatically attaches the authentication token when using token-based authentication.
  client.interceptors.request.use((config) => {
    if (env.authMode === 'token') {
      const token = tokenStorage.get()
      if (token) config.headers.set('Authorization', `Bearer ${token}`)
    }
    return config
  })

  
//   - **Response Interceptor:** Handles network errors, normalizes API errors, and manages unauthorized responses.
  client.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isCancel(error) || !axios.isAxiosError(error)) return Promise.reject(error)

      if (!error.response) {
        return Promise.reject(
          new ApiError('Cannot reach the server. Check your connection and try again.', 0, 'NETWORK_ERROR'),
        )
      }

      const { status, data } = error.response
      if (status === 401 && signOutOnUnauthorized) unauthorizedHandler?.()

      const body = (typeof data === 'object' && data !== null ? data : {}) as ApiErrorBody
      return Promise.reject(
        new ApiError(body.message ?? 'Something went wrong. Try again.', status, toErrorCode(status, body.code)),
      )
    },
  )

  return client
}

// - **api:** Client for authenticated requests; triggers sign-out on 401.
export const api = createClient({ signOutOnUnauthorized: true })

// - **publicApi:** Client for public requests such as login and access requests.
export const publicApi = createClient({ signOutOnUnauthorized: false })
