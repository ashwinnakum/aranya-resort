import {
  ParallaxImage,
  Reveal,
  SplitHeading,
} from "@/components/motion/primitives"
import { img } from "@/data/site"

export function PhotoBand() {
  return (
    <section
      aria-labelledby="band-title"
      className="night relative isolate flex min-h-[80svh] items-center overflow-hidden text-white"
    >
      <ParallaxImage
        src={img("sunset-ridge")}
        alt="The sun setting behind layers of blue ridges in the Western Ghats"
        className="absolute! inset-0 -z-10"
        strength={20}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/40" />
      <figure className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-24">
        <h2 id="band-title" className="sr-only">
          A word from our founder
        </h2>
        <blockquote>
          <SplitHeading
            as="p"
            className="max-w-[900px] text-3xl font-semibold tracking-tight md:text-5xl lg:text-6xl"
          >
            These hills have been here for sixty five million years. Your inbox
            can wait two days.
          </SplitHeading>
        </blockquote>
        <Reveal y={16} delay={0.3}>
          <figcaption className="text-base text-white/80">
            Aditi Deshmukh, founder and host
          </figcaption>
        </Reveal>
      </figure>
    </section>
  )
}
