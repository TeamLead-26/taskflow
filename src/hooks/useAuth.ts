import { useContext } from 'react'
import {
  AuthActionsContext,
  AuthStateContext,
  type AuthActions,
  type AuthState,
} from '../context/auth-context'

// - Provides custom hooks for accessing authentication contexts.
// Separates authentication state from actions for better organization and reduced unnecessary re-renders.

// - `useAuthState()`: Returns the authentication status and current user.
export function useAuthState(): AuthState {
  const state = useContext(AuthStateContext)
  if (!state) throw new Error('useAuthState must be used inside <AuthProvider>.')
  return state
}
// - `useAuthActions()`: Returns authentication actions such as login and logout.
export function useAuthActions(): AuthActions {
  const actions = useContext(AuthActionsContext)
  if (!actions) throw new Error('useAuthActions must be used inside <AuthProvider>.')
  return actions
}
