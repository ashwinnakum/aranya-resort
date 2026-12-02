import { useRef } from "react"
import { Link } from "react-router"
import { ArrowRight, ArrowUpRight, Users } from "@phosphor-icons/react"
import { Reveal, SplitHeading } from "@/components/motion/primitives"
import { gsap, useGSAP } from "@/lib/gsap"
import { VILLAS, formatINR } from "@/data/site"
import { cn } from "@/lib/utils"
import { DESKTOP_MOTION, Eyebrow, useMediaQuery } from "./shared"

const ALT: Record<string, string> = {
  "cliff-villa": "Cliff Villa deck hanging over the misty valley",
  "forest-suite": "Forest Suite bedroom framed by teak trees",
  "pool-house": "Pool House with its infinity pool facing the valley",
  "monsoon-loft": "Monsoon Loft interior under a glass roof",
}

export function Stays() {
  const pinned = useMediaQuery(DESKTOP_MOTION)
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!pinned || !track.current || !root.current) return
      const el = track.current
      const distance = () =>
        Math.max(0, el.scrollWidth - document.documentElement.clientWidth)

      const move = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current.querySelector("[data-pin]"),
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Each photo drifts inside its frame while the track moves
      gsap.utils
        .toArray<HTMLElement>("[data-stay-img]", root.current)
        .forEach((image) => {
          gsap.fromTo(
            image,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement,
                containerAnimation: move,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          )
        })
    },
    { scope: root, dependencies: [pinned], revertOnUpdate: true }
  )

  return (
    <section
      ref={root}
      aria-labelledby="stays-title"
      className="relative overflow-hidden bg-mist"
    >
      <div
        data-pin
        className={cn(
          pinned
            ? "flex h-svh flex-col justify-center gap-10 pt-24 pb-12"
            : "flex flex-col gap-12 py-24"
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Eyebrow>Stays</Eyebrow>
            <SplitHeading className="max-w-[560px] text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="stays-title">Four villas, four different views</span>
            </SplitHeading>
          </div>
          <Reveal
            y={24}
            className="flex max-w-[360px] flex-col items-start gap-4"
          >
            <p className="text-base text-muted-foreground">
              Every villa faces the valley or the forest. None of them face
              another villa.
            </p>
            <Link
              to="/stays"
              className="group inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              View all stays
              <ArrowRight
                weight="bold"
                className="transition-transform duration-500 ease-fluid group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
        </div>

        <div
          className={cn(
            "w-full",
            !pinned &&
              "snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
          )}
        >
          <div
            ref={track}
            className="flex w-max gap-6 px-6 will-change-transform lg:px-[max(24px,calc((100vw-1280px)/2+24px))]"
          >
            {VILLAS.map((v, i) => (
              <Reveal
                key={v.slug}
                y={48}
                delay={i * 0.08}
                as="article"
                className="w-[80vw] shrink-0 snap-start sm:w-[56vw] md:w-[clamp(320px,34vw,480px)]"
              >
                <Link
                  to={`/stays/${v.slug}`}
                  className="group flex flex-col gap-4 rounded-3xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-auto md:h-[40svh]">
                    <div className="size-full transition-transform duration-1000 ease-fluid group-hover:scale-105">
                      <img
                        data-stay-img
                        src={v.image}
                        alt={ALT[v.slug] ?? v.name}
                        loading="lazy"
                        decoding="async"
                        className="size-full scale-[1.16] object-cover"
                      />
                    </div>
                    <span className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-background/90 text-foreground opacity-0 transition-opacity duration-500 ease-fluid group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowUpRight weight="bold" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 px-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-semibold tracking-tight">
                        {v.name}
                      </h3>
                      <p className="shrink-0 text-sm text-muted-foreground">
                        <span className="text-base font-semibold text-foreground">
                          {formatINR(v.pricePerNight)}
                        </span>{" "}
                        / night
                      </p>
                    </div>
                    <p className="line-clamp-2 text-base text-muted-foreground">
                      {v.short}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users aria-hidden /> Up to {v.guests} guests · {v.size}{" "}
                      m²
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
            <div className="flex w-[60vw] shrink-0 snap-start sm:w-[40vw] md:w-[clamp(240px,22vw,320px)]">
              <Link
                to="/stays"
                className="group flex w-full flex-col justify-between gap-8 rounded-3xl bg-primary p-8 text-primary-foreground md:h-[40svh]"
              >
                <span className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80">
                  All stays
                </span>
                <span className="flex flex-col gap-4">
                  <span className="text-3xl font-semibold tracking-tight">
                    Compare villas, dates and prices
                  </span>
                  <ArrowRight
                    weight="bold"
                    className="size-8 transition-transform duration-500 ease-fluid group-hover:translate-x-2"
                    aria-hidden
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
