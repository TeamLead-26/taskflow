import { SignedInLayout } from '../components/layout/SignedInLayout'

// Placeholder for the Team Lead dashboard.
export default function DashboardPage() {
  return (
    <SignedInLayout title="Team Lead dashboard">
      <p className="text-muted-strong">Task summaries will appear here.</p>
    </SignedInLayout>
  )
}
