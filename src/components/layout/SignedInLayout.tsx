import type { ReactNode } from 'react'
import { useAuthActions, useAuthState } from '../../hooks/useAuth'
import { Button } from '../ui/Button'
import { BrandMark } from './BrandMark'

//  Shared layout for authenticated pages.

export function SignedInLayout({ title, children }: { title: string; children: ReactNode }) {
  const { user } = useAuthState()
  const { logout } = useAuthActions()

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <BrandMark />
          <div className="flex items-center gap-3">
            <span className="text-muted-strong">{user?.fullName}</span>
            <Button variant="secondary" onClick={() => void logout()}>
              Sign out
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-heading font-bold text-ink">{title}</h1>
        <div className="mt-4">{children}</div>
      </main>
    </div>
  )
}
