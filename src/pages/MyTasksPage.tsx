import { SignedInLayout } from '../components/layout/SignedInLayout'

// Placeholder for the Team Member task list.
export default function MyTasksPage() {
  return (
    <SignedInLayout title="My tasks">
      <p className="text-muted-strong">Your assigned tasks will appear here.</p>
    </SignedInLayout>
  )
}
