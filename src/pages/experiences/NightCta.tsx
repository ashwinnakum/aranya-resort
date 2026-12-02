import type { ReactNode } from "react"
import { Link } from "react-router"
import { ArrowRight } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion/MagneticButton"
import { Reveal, SplitHeading } from "@/components/motion/primitives"

/** Dark closing band with one clear next step. */
export function NightCta({
  eyebrow,
  title,
  text,
  action,
  secondary,
}: {
  eyebrow: string
  title: string
  text: string
  action?: ReactNode
  secondary?: { label: string; to: string }
}) {
  return (
    <section className="night bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-24 md:py-32 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-6">
          <Reveal y={24}>
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">{eyebrow}</p>
          </Reveal>
          <SplitHeading className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</SplitHeading>
          <Reveal delay={0.2} y={24}>
            <p className="max-w-xl text-lg text-muted-foreground">{text}</p>
          </Reveal>
        </div>
        <Reveal delay={0.3} y={24} className="flex flex-wrap items-center gap-4">
          {action ?? (
            <Magnetic>
              <Button asChild size="lg" className="h-12 rounded-full px-8 text-base font-semibold">
                <Link to="/book">
                  Check dates
                  <ArrowRight data-icon="inline-end" weight="bold" />
                </Link>
              </Button>
            </Magnetic>
          )}
          {secondary && (
            <Button asChild variant="link" className="h-12 text-base font-semibold text-foreground">
              <Link to={secondary.to}>{secondary.label}</Link>
            </Button>
          )}
        </Reveal>
      </div>
    </section>
  )
}
