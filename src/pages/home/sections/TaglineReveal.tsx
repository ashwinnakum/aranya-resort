import {
  CountUp,
  RevealGroup,
  RevealItem,
  WordReveal,
} from "@/components/motion/primitives"
import { Separator } from "@/components/ui/separator"
import { STATS } from "@/data/site"
import { Eyebrow } from "./shared"

const LINE =
  "Twenty seven villas, one hundred and twelve acres of forest, and not a single traffic light. Slow down. The valley will wait."

export function TaglineReveal() {
  return (
    <section aria-labelledby="tagline-title" className="bg-background py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6">
        <div className="flex flex-col gap-8">
          <Eyebrow as="h2" id="tagline-title">
            The idea
          </Eyebrow>
          <WordReveal
            text={LINE}
            className="max-w-5xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl"
          />
        </div>

        <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <RevealItem key={s.label} className="flex flex-col gap-4">
              <Separator />
              <CountUp
                value={s.value}
                suffix={s.suffix}
                className="text-4xl font-semibold tracking-tight md:text-5xl"
              />
              <p className="text-sm text-muted-foreground md:text-base">
                {s.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
