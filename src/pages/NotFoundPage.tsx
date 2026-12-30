import { Link } from 'react-router'
import { AuthLayout } from '../components/layout/AuthLayout'
import { paths } from '../routes/paths'

// - Displays a fallback page for unknown routes.

export default function NotFoundPage() {
  return (
    <AuthLayout title="Page not found" subtitle="The address does not match any screen.">
      <Link to={paths.root} className="font-medium text-primary underline">
        Go to the start page
      </Link>
    </AuthLayout>
  )
}
