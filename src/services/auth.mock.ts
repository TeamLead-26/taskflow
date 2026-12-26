import { ApiError } from '../lib/api-error'
import { tokenStorage } from '../lib/token-storage'
import type { AuthService } from './auth.service'
import type { AccountStatus, User } from '../types/auth'

// - Provides a mock authentication service for development and testing.
interface MockAccount {
  user: User
  password: string
  status: AccountStatus
}

const accounts: MockAccount[] = [
  {
    user: { id: 'u-1', fullName: 'Lina Haddad', email: 'lead@taskflow.test', role: 'team_lead' },
    password: 'Lead#12345',
    status: 'active',
  },
  {
    user: { id: 'u-2', fullName: 'Omar Saleh', email: 'member@taskflow.test', role: 'team_member' },
    password: 'Member#12345',
    status: 'active',
  },
  {
    user: { id: 'u-3', fullName: 'Rana Aziz', email: 'pending@taskflow.test', role: 'team_member' },
    password: 'Pending#12345',
    status: 'pending',
  },
  {
    user: { id: 'u-4', fullName: 'Sami Nasser', email: 'rejected@taskflow.test', role: 'team_member' },
    password: 'Rejected#12345',
    status: 'rejected',
  },
]

const TOKEN_PREFIX = 'mock-token-'

function delay(milliseconds: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }
    const timer = setTimeout(resolve, milliseconds)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

export const mockAuthService: AuthService = {
  async login({ email, password }, signal) {
    await delay(600, signal)
    const account = accounts.find((item) => item.user.email === email.trim().toLowerCase())

    if (!account || account.password !== password) {
      throw new ApiError('Incorrect email or password.', 401, 'INVALID_CREDENTIALS')
    }
    
    if (account.status === 'pending') {
      throw new ApiError('Account is waiting for approval.', 403, 'ACCOUNT_PENDING')
    }
    if (account.status === 'rejected') {
      throw new ApiError('Access request was rejected.', 403, 'ACCOUNT_REJECTED')
    }

    tokenStorage.set(`${TOKEN_PREFIX}${account.user.id}`)
    return account.user
  },

  async requestAccess({ email }, signal) {
    await delay(600, signal)
    if (accounts.some((item) => item.user.email === email.trim().toLowerCase())) {
      throw new ApiError('This email already has a request.', 409, 'EMAIL_ALREADY_EXISTS')
    }
    
  },

  async getCurrentUser(signal) {
    await delay(300, signal)
    const token = tokenStorage.get()
    const account = accounts.find((item) => `${TOKEN_PREFIX}${item.user.id}` === token)
    if (!account || account.status !== 'active') {
      throw new ApiError('Not signed in.', 401, 'UNAUTHORIZED')
    }
    return account.user
  },

  async logout() {
    await delay(200)
    tokenStorage.clear()
  },
}
