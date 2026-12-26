import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isAbortError } from '../lib/api-error'
import { env } from '../lib/env'
import { setUnauthorizedHandler } from '../lib/http'
import { tokenStorage } from '../lib/token-storage'
import { authService } from '../services'
import { AuthActionsContext, AuthStateContext, type AuthActions, type AuthState } from './auth-context'

// - Manages the application's authentication state using React Context.
// - Restores the user's session after a page refresh.

function mayHaveSession(): boolean {
  return env.authMode === 'cookie' || Boolean(tokenStorage.get())
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [shouldRestore] = useState(mayHaveSession)
  const [state, setState] = useState<AuthState>(() => ({
    status: shouldRestore ? 'loading' : 'unauthenticated',
    user: null,
  }))

  
  useEffect(() => {
    if (!shouldRestore) return

    const controller = new AbortController()
    authService.getCurrentUser(controller.signal).then(
      (user) => setState({ status: 'authenticated', user }),
      (error: unknown) => {
        if (isAbortError(error)) return
        tokenStorage.clear()
        setState({ status: 'unauthenticated', user: null })
      },
    )
    return () => controller.abort()
  }, [shouldRestore])

  
  useEffect(() => {
    setUnauthorizedHandler(() => {
      tokenStorage.clear()
      setState({ status: 'unauthenticated', user: null })
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  const login = useCallback<AuthActions['login']>(async (credentials) => {
    const user = await authService.login(credentials)
    setState({ status: 'authenticated', user })
    return user
  }, [])

  const logout = useCallback<AuthActions['logout']>(async () => {
    try {
      await authService.logout()
    } finally {
      setState({ status: 'unauthenticated', user: null })
    }
  }, [])

  
  const actions = useMemo<AuthActions>(() => ({ login, logout }), [login, logout])

  return (
    <AuthStateContext value={state}>
      <AuthActionsContext value={actions}>{children}</AuthActionsContext>
    </AuthStateContext>
  )
}
