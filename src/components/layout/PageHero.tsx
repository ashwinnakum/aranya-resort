import type { ReactNode } from "react"
import { ParallaxImage, Reveal, SplitHeading } from "@/components/motion/primitives"

/**
 * Shared hero for inner pages: full-bleed parallax photo, dark scrim,
 * eyebrow + split-line heading + short intro. Keeps every page consistent.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
  height = "short",
}: {
  eyebrow: string
  title: string
  intro?: string
  image: string
  imageAlt: string
  children?: ReactNode
  height?: "short" | "tall"
}) {
  return (
    <section className={height === "tall" ? "relative min-h-svh" : "relative min-h-[72svh]"}>
      <ParallaxImage src={image} alt={imageAlt} className="absolute inset-0" strength={18} priority />
      <div className="absolute inset-0 bg-black/45" aria-hidden />
      <div className="relative mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-end px-6 pt-40 pb-16 text-white">
        <Reveal y={24}>
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] uppercase opacity-80">{eyebrow}</p>
        </Reveal>
        <SplitHeading as="h1" trigger="load" delay={0.6} className="max-w-[680px] text-5xl font-semibold tracking-tight md:text-7xl">
          {title}
        </SplitHeading>
        {intro && (
          <Reveal delay={0.9} y={24}>
            <p className="mt-6 max-w-[680px] text-lg text-white/85">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
