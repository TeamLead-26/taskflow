// Left side of the signed-out screens. Shown from the lg breakpoint up; the phone/tablet layout

export function AuthBrandPanel() {
  return (
    <aside className="hidden max-w-md flex-col gap-6 lg:flex">
      <p className="text-body font-semibold uppercase tracking-wide text-primary">Team workspace</p>
      <p className="text-heading font-bold text-ink">Bring your team’s work together.</p>
      <p className="text-body text-muted-strong">
        Plan tasks, clarify ownership, and keep everyone moving in the same direction.
      </p>
      <p className="mt-4 border-t border-line pt-6 text-body text-muted-strong">
        A shared space for focused, transparent teamwork.
      </p>
    </aside>
  )
}
