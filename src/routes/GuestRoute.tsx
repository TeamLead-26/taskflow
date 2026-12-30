import { Navigate, Outlet, useLocation } from 'react-router'
import { FullPageSpinner } from '../components/feedback/FullPageSpinner'
import { useAuthState } from '../hooks/useAuth'
import { getRedirectPath, homePathFor } from './paths'

// Protects guest-only pages.

// Pages for signed-out visitors (login, request access). Signed-in users are sent on to their home.
export function GuestRoute() {
  const { status, user } = useAuthState()
  const location = useLocation()

  if (status === 'loading') return <FullPageSpinner />

  if (status === 'authenticated' && user) {
    return <Navigate to={getRedirectPath(location.state) ?? homePathFor(user.role)} replace />
  }

  // Outlet renders the matching nested route.
  return <Outlet />
}
