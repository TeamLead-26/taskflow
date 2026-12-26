import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { FullPageSpinner } from '../components/feedback/FullPageSpinner'
import { useAuthState } from '../hooks/useAuth'
import { GuestRoute } from './GuestRoute'
import { homePathFor, paths } from './paths'
// import { ProtectedRoute } from './ProtectedRoute'

// Defines the application's routes.
// Suspense displays a fallback while lazy components load.

// Each page is its own chunk: the browser only downloads the screen being opened.
const LoginPage = lazy(() => import('../pages/LoginPage'))
const RequestAccessPage = lazy(() => import('../pages/RequestAccessPage'))
// const DashboardPage = lazy(() => import('../pages/DashboardPage'))
// const MyTasksPage = lazy(() => import('../pages/MyTasksPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

function RootRedirect() {
  const { status, user } = useAuthState()
  if (status === 'loading') return <FullPageSpinner />
  return <Navigate to={user ? homePathFor(user.role) : paths.login} replace />
}

export function AppRoutes() {
  return (
    <Suspense fallback={<FullPageSpinner />}>
      <Routes>
        <Route path={paths.root} element={<RootRedirect />} />

        <Route element={<GuestRoute />}>
          <Route path={paths.login} element={<LoginPage />} />
          <Route path={paths.requestAccess} element={<RequestAccessPage />} />
        </Route>

        {/* <Route element={<ProtectedRoute allowedRoles={['team_lead']} />}>
          <Route path={paths.dashboard} element={<DashboardPage />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['team_member']} />}>
          <Route path={paths.myTasks} element={<MyTasksPage />} />
        </Route> */}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
