import { Navigate, Outlet, useLocation } from 'react-router'
import { FullPageSpinner } from '../components/feedback/FullPageSpinner'
import { useAuthState } from '../hooks/useAuth'
import type { Role } from '../types/auth'
import { homePathFor, paths } from './paths'

// - Protects authenticated routes.
// - allowedRoles defines permitted user roles.
interface ProtectedRouteProps {
  allowedRoles?: readonly Role[]
}

// This guard only improves the experience. Real authorization (who may read or change what)
// is enforced by the backend on every API call.
export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { status, user } = useAuthState()
  const location = useLocation()

  if (status === 'loading') return <FullPageSpinner />

  if (status === 'unauthenticated' || !user) {
    return <Navigate to={paths.login} replace state={{ from: location }} />
  }
// - includes() checks whether the user's role is allowed.
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={homePathFor(user.role)} replace />
  }

  return <Outlet />
}
