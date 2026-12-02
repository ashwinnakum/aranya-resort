import { useSyncExternalStore, type ReactNode } from "react"
import { Link } from "react-router"
import { ArrowRight } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion/MagneticButton"
import { cn } from "@/lib/utils"

/** Large-motion sections (pins, horizontal tracks) only run on desktop with motion allowed. */
export const DESKTOP_MOTION =
  "(min-width: 768px) and (prefers-reduced-motion: no-preference)"

/** Live media query, re-renders when it flips (e.g. window resize). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** Small uppercase label above a section heading. */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
  id,
}: {
  children: ReactNode
  className?: string
  as?: "p" | "h2"
  id?: string
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-xs font-semibold tracking-[0.3em] uppercase opacity-70",
        className
      )}
    >
      {children}
    </Tag>
  )
}

/** The one primary CTA style on the site. */
export function BookCta({ className }: { className?: string }) {
  return (
    <Magnetic className={className}>
      <Button
        asChild
        size="lg"
        className="h-12 rounded-full px-6 text-base font-semibold"
      >
        <Link to="/book">
          Book your stay
          <ArrowRight data-icon="inline-end" weight="bold" />
        </Link>
      </Button>
    </Magnetic>
  )
}
