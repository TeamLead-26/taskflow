import { LoaderCircle } from 'lucide-react'

// - Reusable full-page loading indicator.

export function FullPageSpinner() {
  return (
    <div role="status" className="flex min-h-dvh items-center justify-center text-primary">
      <LoaderCircle aria-hidden="true" className="size-8 animate-spin motion-reduce:animate-none" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
