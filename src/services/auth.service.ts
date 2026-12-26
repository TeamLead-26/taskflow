import type { LoginCredentials, RequestAccessPayload, User } from '../types/auth'

// - Defines the `AuthService` interface.
// - Specifies the required authentication methods: `login()`, `requestAccess()`, `getCurrentUser()`, and `logout()`.
// - Defines the expected input and return types for each method.
// - Ensures that both mock and real API services follow the same contract.
export interface AuthService {
  login(credentials: LoginCredentials, signal?: AbortSignal): Promise<User>
  requestAccess(payload: RequestAccessPayload, signal?: AbortSignal): Promise<void>
  getCurrentUser(signal?: AbortSignal): Promise<User>
  logout(): Promise<void>
}
