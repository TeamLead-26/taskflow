// Reusable branding component.

export function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white"
      >
        T
      </span>
      <span className="text-base font-semibold text-ink">TaskFlow</span>
    </div>
  )
}
