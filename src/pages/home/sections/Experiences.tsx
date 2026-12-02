import { Link } from "react-router"
import {
  ArrowRight,
  MoonStars,
  Sun,
  SunDim,
  SunHorizon,
  type Icon,
} from "@phosphor-icons/react"
import {
  MaskImage,
  Reveal,
  RevealGroup,
  RevealItem,
  SplitHeading,
} from "@/components/motion/primitives"
import { Badge } from "@/components/ui/badge"
import { EXPERIENCES, formatINR, type Experience } from "@/data/site"
import { cn } from "@/lib/utils"
import { Eyebrow } from "./shared"

const PICKS = [
  "sunrise-yoga",
  "waterfall-trek",
  "infinity-pool",
  "sunset-spa",
  "konkan-dinner",
  "stargazing",
]

/* 4 column bento on desktop:  [0 0 1 2] [0 0 3 2] [4 4 5 5] */
const SPANS = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-2",
  "sm:col-span-2 lg:col-span-2",
]

const TIME: Record<Experience["time"], { label: string; icon: Icon }> = {
  dawn: { label: "Dawn", icon: SunHorizon },
  day: { label: "Day", icon: Sun },
  dusk: { label: "Dusk", icon: SunDim },
  night: { label: "Night", icon: MoonStars },
}

const ALT: Record<string, string> = {
  "sunrise-yoga": "Yoga by the lake at sunrise",
  "waterfall-trek": "A waterfall pouring down a mossy rock face",
  "infinity-pool": "The infinity pool overlooking the forest",
  "sunset-spa": "Warm river stones ready for a spa ritual",
  "konkan-dinner": "A Konkan thali served on a brass plate",
  stargazing: "A sky full of stars above the trees",
}

export function Experiences() {
  const items = PICKS.map((slug) =>
    EXPERIENCES.find((e) => e.slug === slug)
  ).filter((e): e is Experience => Boolean(e))

  return (
    <section aria-labelledby="exp-title" className="bg-background py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Eyebrow>Experiences</Eyebrow>
            <SplitHeading className="max-w-[640px] text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="exp-title">Fill the day, or leave it empty</span>
            </SplitHeading>
          </div>
          <Reveal y={24}>
            <Link
              to="/experiences"
              className="group inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              See all experiences
              <ArrowRight
                weight="bold"
                className="transition-transform duration-500 ease-fluid group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="grid auto-rows-[320px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-4">
          {items.map((e, i) => {
            const t = TIME[e.time]
            const TimeIcon = t.icon
            return (
              <RevealItem key={e.slug} className={cn("h-full", SPANS[i])}>
                <Link
                  to="/experiences"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-white transition-transform duration-700 ease-fluid hover:-translate-y-2 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <MaskImage
                    src={e.image}
                    alt={ALT[e.slug] ?? e.title}
                    className="absolute! inset-0"
                    direction={i % 2 ? "left" : "up"}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-black/35 transition-colors duration-700 ease-fluid group-hover:bg-black/45"
                  />
                  <Badge
                    variant="secondary"
                    className="relative w-fit gap-1 rounded-full px-3 py-1 text-xs font-semibold"
                  >
                    <TimeIcon
                      weight="fill"
                      data-icon="inline-start"
                      aria-hidden
                    />
                    {t.label}
                  </Badge>
                  <div className="relative flex flex-col gap-2">
                    <h3
                      className={cn(
                        "font-semibold tracking-tight",
                        i === 0 ? "text-3xl md:text-4xl" : "text-2xl"
                      )}
                    >
                      {e.title}
                    </h3>
                    <p className="text-sm text-white/80">
                      {e.duration}
                      {e.price ? ` · ${formatINR(e.price)}` : " · Included"}
                    </p>
                    {i === 0 && (
                      <p className="max-w-[420px] text-base text-white/85">
                        {e.description}
                      </p>
                    )}
                  </div>
                </Link>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
