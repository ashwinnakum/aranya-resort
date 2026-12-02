import { Phone } from "@phosphor-icons/react"
import {
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "@/components/motion/primitives"
import { SITE, img } from "@/data/site"
import { BookCta, Eyebrow } from "./shared"

export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="night relative isolate flex min-h-[88svh] items-center overflow-hidden bg-night text-foreground"
    >
      <ParallaxImage
        src={img("stars")}
        alt="The Milky Way arching over the dark forest"
        className="absolute! inset-0 -z-10"
        strength={24}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/55" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-24 text-center">
        <Eyebrow>Clear skies from October to February</Eyebrow>
        <SplitHeading className="max-w-[680px] text-5xl font-semibold tracking-tight md:text-7xl">
          <span id="cta-title">Your ridge is waiting</span>
        </SplitHeading>
        <Reveal y={24} delay={0.2}>
          <p className="max-w-[480px] text-lg text-foreground/80">
            Check in from {SITE.checkIn}. Breakfast is included, and so is the
            view.
          </p>
        </Reveal>
        <Reveal y={24} delay={0.35}>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <BookCta />
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 text-base font-semibold underline-offset-4 hover:underline"
            >
              <Phone weight="bold" aria-hidden />
              {SITE.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
