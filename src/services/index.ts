import { env } from '../lib/env'
import { apiAuthService } from './auth.api'
import type { AuthService } from './auth.service'

async function resolveAuthService(): Promise<AuthService> {
  if (env.useMock) {
    const { mockAuthService } = await import('./auth.mock')
    return mockAuthService
  }
  return apiAuthService
}

export const authService: AuthService = {
  login: async (credentials, signal) => (await resolveAuthService()).login(credentials, signal),
  requestAccess: async (payload, signal) => (await resolveAuthService()).requestAccess(payload, signal),
  getCurrentUser: async (signal) => (await resolveAuthService()).getCurrentUser(signal),
  logout: async () => (await resolveAuthService()).logout(),
}
