import { useRef } from "react"
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { Reveal } from "@/components/motion/primitives"
import { img } from "@/data/site"
import { cn } from "@/lib/utils"

const MILESTONES = [
  {
    year: "2014",
    title: "Thirty one acres of tired land",
    text: "Aditi buys a bare, overgrazed slope above Mulshi from three farming families. Two of them still work with us today.",
    image: img("misty-peaks"),
    alt: "Bare ridge lines in morning mist",
  },
  {
    year: "2017",
    title: "112 acres given back to the forest",
    text: "With the forest department and local schools we replant native species across 112 acres, including the neighbouring hills.",
    image: img("forest-trail"),
    alt: "Trail through young native forest",
  },
  {
    year: "2019",
    title: "The first six villas open",
    text: "Built from local basalt and reclaimed teak, placed between trees so that not one old tree had to come down.",
    image: img("villa-cliff"),
    alt: "Cliff Villa deck above the valley",
  },
  {
    year: "2021",
    title: "A kitchen that starts in the farm",
    text: "Chef Meenal joins and plants a four acre farm. Today it grows 38 crops and most of what you eat at dinner.",
    image: img("breakfast-plate"),
    alt: "Breakfast plate with farm produce",
  },
  {
    year: "2024",
    title: "27 villas, all running on the sun",
    text: "The last villa opens and we stop growing on purpose. Solar now covers 84% of what the ridge uses in a year.",
    image: img("pool-view"),
    alt: "Infinity pool facing the valley",
  },
]

/**
 * Vertical timeline whose line draws itself as you scroll (GSAP scrub on scaleY),
 * while each milestone dot lights up when the line reaches it.
 */
export function Timeline() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const fill = root.current?.querySelector<HTMLElement>("[data-line-fill]")
      const items = gsap.utils.toArray<HTMLElement>("[data-milestone]")
      if (!fill) return
      if (prefersReducedMotion()) {
        gsap.set(fill, { scaleY: 1 })
        items.forEach((el) => el.classList.add("is-active"))
        return
      }
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 60%", scrub: 0.8 },
        }
      )
      items.forEach((el) =>
        ScrollTrigger.create({ trigger: el, start: "top 60%", toggleClass: { targets: el, className: "is-active" } })
      )
    },
    { scope: root }
  )

  return (
    <div ref={root} className="relative">
      {/* Track and fill. Left on mobile, centered on desktop. */}
      <div className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2" aria-hidden>
        <div data-line-fill className="absolute inset-0 origin-top bg-clay will-change-transform" />
      </div>

      <ol className="flex flex-col gap-16 md:gap-24">
        {MILESTONES.map((m, i) => {
          const right = i % 2 === 1
          return (
            <li key={m.year} data-milestone className="group relative pl-12 md:pl-0">
              <span
                className="absolute top-2 left-4 grid size-4 -translate-x-1/2 place-items-center rounded-full border-2 border-border bg-background transition-[border-color,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-[.is-active]:scale-125 group-[.is-active]:border-clay md:left-1/2"
                aria-hidden
              >
                <span className="size-1.5 scale-0 rounded-full bg-clay transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-[.is-active]:scale-100" />
              </span>
              <div className={cn("md:grid md:grid-cols-2 md:gap-24", right && "md:[&>*:first-child]:col-start-2")}>
                <Reveal y={48} className={cn("flex flex-col gap-4", !right && "md:items-end md:text-right")}>
                  <p className="text-6xl font-semibold tracking-tight text-muted-foreground/40 tabular-nums transition-colors duration-700 group-[.is-active]:text-clay md:text-7xl">
                    {m.year}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight">{m.title}</h3>
                  <p className="max-w-[420px] text-base text-muted-foreground">{m.text}</p>
                  <div className="relative mt-2 aspect-[16/10] w-full max-w-[420px] overflow-hidden rounded-2xl">
                    <img
                      src={m.image}
                      alt={m.alt}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="absolute inset-0 size-full scale-110 object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-[.is-active]:scale-100"
                    />
                  </div>
                </Reveal>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
