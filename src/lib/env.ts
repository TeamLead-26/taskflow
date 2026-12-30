export type AuthMode = 'token' | 'cookie'

// - Centralizes environment configuration in one place.

// - `readBoolean()`: Converts environment variable strings into boolean values.
function readBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback
  return value === 'true'
}
// - `readAuthMode()`: Validates the authentication mode and applies a default value.
function readAuthMode(value: string | undefined): AuthMode {
  return value === 'cookie' ? 'cookie' : 'token'
}


// - `apiUrl`: Defines the API base URL, defaulting to `/api` and removing trailing slashes.
// - `useMock`: Controls whether mock data is enabled, defaulting to `true` in development and `false` in production.
// - `authMode`: Defines the authentication method (`token` or `cookie`), defaulting to `token`.
export const env = {
  apiUrl: (import.meta.env.VITE_API_URL ?? '/api').replace(/\/+$/, ''),
  
  useMock: readBoolean(import.meta.env.VITE_USE_MOCK, import.meta.env.DEV),
  authMode: readAuthMode(import.meta.env.VITE_AUTH_MODE),
} as const

// - Uses `as const` to make the configuration properties readonly.