import type { ReactNode } from 'react'
import { env } from '../../lib/env'
import { Alert } from '../feedback/Alert'
import { BrandMark } from './BrandMark'

interface AuthLayoutProps {
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}

// Frame shared by every signed-out screen  brand panel on desktop, card on the right.
// The brand panel is hidden below the lg breakpoint. ASSUMPTION: Figma leaves the mobile layout "to be confirmed".
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="min-h-dvh bg-canvas lg:grid lg:grid-cols-2">
      <aside className="hidden flex-col justify-between p-12 lg:flex">
        <BrandMark />
        <div className="max-w-md">
          <p className="font-semibold tracking-wide text-primary uppercase">Team workspace</p>
          <p className="mt-3 text-heading font-bold text-ink">Bring your team’s work together.</p>
          <p className="mt-4 text-muted-strong">
            Plan tasks, clarify ownership, and keep everyone moving in the same direction.
          </p>
        </div>
        <p className="border-t border-line pt-6 text-muted-strong">
          A shared space for focused, transparent teamwork.
        </p>
      </aside>

      <main className="flex flex-col items-center justify-center px-4 py-8 sm:px-8">
        <div className="mb-6 lg:hidden">
          <BrandMark />
        </div>
        <div className="w-full max-w-md space-y-4">
          {env.useMock && <Alert variant="info">Mock mode: the data on this screen is simulated, not from a server.</Alert>}
          <section className="rounded-card border border-line bg-surface p-6 shadow-sm sm:p-8">
            <h1 className="text-heading font-bold text-ink">{title}</h1>
            {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </section>
          {footer && <div className="space-y-3 text-center text-muted-strong">{footer}</div>}
        </div>
      </main>
    </div>
  )
}
