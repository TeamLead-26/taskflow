// Displays the TaskFlow brand.

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-md bg-primary text-body font-bold text-white"
      >
        T
      </span>
      <span className="text-base font-bold text-ink">TaskFlow</span>
    </div>
  )
}
