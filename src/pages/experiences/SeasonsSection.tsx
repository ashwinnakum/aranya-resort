import { useRef } from "react"
import { CloudRain, Snowflake, Sun, Thermometer, type Icon } from "@phosphor-icons/react"
import { img } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"
import { Reveal } from "@/components/motion/primitives"

interface Season {
  name: string
  months: string
  temp: string
  icon: Icon
  image: string
  imageAlt: string
  inset: string
  insetAlt: string
  text: string
  special: string[]
}

const SEASONS: Season[] = [
  {
    name: "Monsoon",
    months: "June to September",
    temp: "19°C to 26°C",
    icon: CloudRain,
    image: img("waterfall"),
    imageAlt: "A waterfall pouring through green forest during the monsoon",
    inset: img("misty-peaks"),
    insetAlt: "Mist drifting over the peaks of the Western Ghats",
    text: "The ridge turns electric green and more than 30 seasonal falls appear on the cliffs opposite. Clouds drift through the villas at eye level.",
    special: ["Hidden waterfall trek runs daily", "Firefly walks in early June", "Hot kanda bhaji on the terrace at 4 pm"],
  },
  {
    name: "Winter",
    months: "October to February",
    temp: "9°C to 27°C",
    icon: Snowflake,
    image: img("stars"),
    imageAlt: "The Milky Way over a dark ridge on a clear winter night",
    inset: img("sunrise-lake"),
    insetAlt: "Sunrise over a still lake in the valley",
    text: "Clear, dry air and the darkest skies of the year. Mornings start with valley fog that burns off by nine, nights are made for the telescope.",
    special: ["Best season for stargazing", "Karvy and wild orchids in bloom", "Bonfire every night, not only Saturdays"],
  },
  {
    name: "Summer",
    months: "March to May",
    temp: "21°C to 34°C",
    icon: Sun,
    image: img("pool-view"),
    imageAlt: "The infinity pool at the cliff edge on a bright summer afternoon",
    inset: img("sunset-ridge"),
    insetAlt: "Copper sunset light over the ridge",
    text: "Long golden evenings and the ripest mangoes from the Konkan coast. The pool stays shaded after three, and the ridge breeze keeps nights cool.",
    special: ["Alphonso mango menu at the Hearth", "Pool open until 10 pm", "Early forest walks for migrating birds"],
  },
]

/**
 * Horizontal, scroll pinned tour of the three seasons on large screens.
 * Below 1024px (or with reduced motion) the panels simply stack.
 */
export function SeasonsSection() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current
        if (!el || !section.current) return
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        // Each photo drifts inside its frame while the track moves.
        gsap.utils.toArray<HTMLElement>("[data-season-img]").forEach((image) => {
          gsap.fromTo(
            image,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: image.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            }
          )
        })
        gsap.utils.toArray<HTMLElement>("[data-season-inset]").forEach((inset) => {
          gsap.fromTo(
            inset,
            { yPercent: 24, rotate: 4 },
            {
              yPercent: -8,
              rotate: -2,
              ease: "none",
              scrollTrigger: { trigger: inset, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            }
          )
        })
      })
      return () => mm.revert()
    },
    { scope: section }
  )

  return (
    <section ref={section} aria-labelledby="seasons-heading" className="overflow-hidden bg-mist">
      <div
        ref={track}
        className="flex flex-col gap-16 px-6 py-24 will-change-transform lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-24 lg:px-24 lg:py-0"
      >
        <div className="flex max-w-md shrink-0 flex-col gap-6">
          <Reveal y={24}>
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Seasons</p>
          </Reveal>
          <h2 id="seasons-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
            Three seasons, three different ridges
          </h2>
          <p className="text-lg text-muted-foreground">
            The Ghats change completely through the year. Here is what each season brings, so you can pick yours.
          </p>
          <p className="hidden text-sm font-semibold text-muted-foreground lg:block">Keep scrolling →</p>
        </div>

        {SEASONS.map((s, i) => {
          const IconCmp = s.icon
          return (
            <article key={s.name} className="flex shrink-0 flex-col gap-8 lg:w-[72vw] lg:flex-row lg:items-center lg:gap-16 xl:w-[64vw]">
              <div className="relative shrink-0 lg:w-3/5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/10] lg:aspect-auto lg:h-[72svh]">
                  <img
                    data-season-img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-y-0 -left-[10%] h-full w-[120%] max-w-none object-cover"
                  />
                  <span className="absolute top-6 left-6 text-xs font-semibold tracking-[0.3em] text-white uppercase">
                    0{i + 1} / 0{SEASONS.length}
                  </span>
                </div>
                <div
                  data-season-inset
                  className="absolute -right-4 -bottom-8 hidden aspect-square w-40 overflow-hidden rounded-2xl border-4 border-mist shadow-2xl shadow-black/20 sm:block lg:-right-12 lg:w-48"
                >
                  <img src={s.inset} alt={s.insetAlt} loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
              </div>
              <div className="flex max-w-md flex-col gap-6">
                <div className="flex items-center gap-4 text-sm font-semibold text-muted-foreground">
                  <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                    <IconCmp size={22} weight="fill" aria-hidden />
                  </span>
                  <span>{s.months}</span>
                </div>
                <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">{s.name}</h3>
                <p className="text-lg text-muted-foreground">{s.text}</p>
                <ul className="flex flex-col gap-2 border-t border-foreground/10 pt-6">
                  {s.special.map((x) => (
                    <li key={x} className="flex items-start gap-2 text-base">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Thermometer aria-hidden /> {s.temp}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
