// Types for our own environment variables (vite/client already provides import.meta.env).
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_USE_MOCK?: string
  readonly VITE_AUTH_MODE?: string
}
