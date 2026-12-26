import type { Role } from '../types/auth'
// Centralizes application route paths.

// Every URL lives here, so renaming a page means changing one line.
export const paths = {
  root: '/',
  login: '/login',
  requestAccess: '/request-access',
  dashboard: '/dashboard',
  myTasks: '/my-tasks',
} as const

export function homePathFor(role: Role): string {
  return role === 'team_lead' ? paths.dashboard : paths.myTasks
}

// Where a user was heading before being sent to the login page (set by ProtectedRoute).
export function getRedirectPath(locationState: unknown): string | null {
  if (typeof locationState !== 'object' || locationState === null || !('from' in locationState)) return null
  const from = locationState.from
  if (typeof from !== 'object' || from === null || !('pathname' in from)) return null
  const pathname = from.pathname
  // Only internal paths, never a full URL.
  return typeof pathname === 'string' && pathname.startsWith('/') ? pathname : null
}
