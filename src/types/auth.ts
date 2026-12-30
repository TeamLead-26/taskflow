// - Defines TypeScript types and interfaces for authentication and user data.

export type Role = 'team_lead' | 'team_member'

export type AccountStatus = 'pending' | 'active' | 'rejected'

export interface User {
  id: string
  fullName: string
  email: string
  role: Role
}

// - `LoginCredentials`: Defines the data required for login.
export interface LoginCredentials {
  email: string
  password: string
}
// - `RequestAccessPayload`: Defines the data required to request account access.
export interface RequestAccessPayload {
  fullName: string
  email: string
  password: string
}
