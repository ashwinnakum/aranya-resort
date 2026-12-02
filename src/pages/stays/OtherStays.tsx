import { Link } from "react-router"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Reveal, SplitHeading } from "@/components/motion/primitives"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { formatINR, VILLAS, type Villa } from "@/data/site"
import { altFor } from "./shared"

/** "Other stays" carousel at the bottom of a villa page. */
export function OtherStays({ current }: { current: Villa }) {
  const others = VILLAS.filter((v) => v.slug !== current.slug)
  return (
    <section aria-labelledby="other-stays" className="overflow-hidden py-24">
      <Carousel opts={{ align: "start" }} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <Reveal y={24}>
              <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Keep exploring</p>
            </Reveal>
            <div id="other-stays">
              <SplitHeading as="h2" className="text-4xl font-semibold tracking-tight md:text-5xl">Other stays</SplitHeading>
            </div>
          </div>
          <div className="flex gap-2">
            <CarouselPrevious className="static size-12 translate-y-0 rounded-full" />
            <CarouselNext className="static size-12 translate-y-0 rounded-full" />
          </div>
        </div>
        <Reveal>
          <CarouselContent className="-ml-4">
            {others.map((v) => (
              <CarouselItem key={v.slug} className="basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3">
                <Link
                  to={`/stays/${v.slug}`}
                  className="group flex flex-col gap-4 rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-3xl">
                    <img
                      src={v.image}
                      alt={altFor(v.image, v.name)}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    />
                    <span className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-background text-foreground transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </span>
                  <span className="flex items-baseline justify-between gap-4 px-2">
                    <span className="text-2xl font-semibold tracking-tight">{v.name}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">{formatINR(v.pricePerNight)} / night</span>
                  </span>
                  <span className="px-2 text-base text-muted-foreground">{v.short}</span>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Reveal>
      </Carousel>
    </section>
  )
}
