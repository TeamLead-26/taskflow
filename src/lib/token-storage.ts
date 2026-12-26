
// - Centralizes token storage using `sessionStorage`.
// - Uses a safe wrapper to handle storage errors without crashing the app.
// - Keeps token access in one place for easier maintenance.

const KEY = 'taskflow.token'

function safely<T>(action: () => T, fallback: T): T {
  try {
    return action()
  } catch {
   
    return fallback
  }
}

// - `get()` retrieves the saved authentication token.
// - `set()` saves the token.
// - `clear()` removes the token.
export const tokenStorage = {
  get: (): string | null => safely(() => sessionStorage.getItem(KEY), null),
  set: (token: string): void => safely(() => sessionStorage.setItem(KEY, token), undefined),
  clear: (): void => safely(() => sessionStorage.removeItem(KEY), undefined),
}
