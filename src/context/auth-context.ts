import { createContext } from 'react'
import type { LoginCredentials, User } from '../types/auth'

// - Defines authentication state and action types.

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

export interface AuthState {
  status: AuthStatus
  user: User | null
}

// - `AuthActions`: Defines login and logout operations.
export interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<User>
  logout: () => Promise<void>
}


export const AuthStateContext = createContext<AuthState | null>(null)
export const AuthActionsContext = createContext<AuthActions | null>(null)
