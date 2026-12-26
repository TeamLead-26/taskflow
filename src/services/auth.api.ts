import { api, publicApi } from '../lib/http'
import { env } from '../lib/env'
import { tokenStorage } from '../lib/token-storage'
import type { AuthService } from './auth.service'
import type { User } from '../types/auth'

// - Handles authentication requests using the real Backend API.

interface LoginResponse {
  user: User
  token?: string // only in token mode; cookie sessions send nothing here
}

export const apiAuthService: AuthService = {
  // - `login()`: Sends login credentials and stores the token when token-based authentication is enabled.
  async login(credentials, signal) {
    const { data } = await publicApi.post<LoginResponse>('/auth/login', credentials, { signal })
    if (env.authMode === 'token' && data.token) tokenStorage.set(data.token)
    return data.user
  },

  // - `requestAccess()`: Sends a new account access request.
  async requestAccess(payload, signal) {
    await publicApi.post('/auth/request-access', payload, { signal })
  },

  // - `getCurrentUser()`: Fetches the currently authenticated user.
  async getCurrentUser(signal) {
    const { data } = await api.get<User>('/auth/me', { signal })
    return data
  },

  async logout() {
    try {
      await publicApi.post('/auth/logout')
    } finally {
      
      tokenStorage.clear()
    }
  },
}
