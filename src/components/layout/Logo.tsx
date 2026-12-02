import { cn } from "@/lib/utils"

/** Mark: a sun rising between two ridgelines. Uses currentColor so it works on any background. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-8", className)} aria-hidden fill="none">
      <circle cx="20" cy="17" r="6" fill="currentColor" opacity="0.9" />
      <path d="M3 31 L14 19 L21 26 L27 20 L37 31 Z" fill="currentColor" />
      <path d="M3 34 H37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <LogoMark className="size-7" />
      <span className="text-lg font-semibold tracking-[0.18em] uppercase">Aranya</span>
    </span>
  )
}
