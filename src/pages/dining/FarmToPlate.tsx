import { useRef } from "react"
import { Basket, CookingPot, Fire, Plant, type Icon } from "@phosphor-icons/react"
import { img } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"
import { Reveal } from "@/components/motion/primitives"

interface Step {
  title: string
  icon: Icon
  text: string
  image: string
  alt: string
}

const STEPS: Step[] = [
  { title: "Grow", icon: Plant, text: "Two acres of terraced beds below the villas. Red rice, val beans, brinjal, turmeric and 23 kinds of greens, all watered from our own spring.", image: img("green-hills"), alt: "Green terraced hills on the farm below the resort" },
  { title: "Harvest", icon: Basket, text: "Meenal walks the beds at 6 am with the farm team and decides the menu from what is ready. Nothing is picked more than a day before it is cooked.", image: img("breakfast"), alt: "Fresh fruit and breakfast produce laid out on a table" },
  { title: "Cook over wood", icon: Fire, text: "Mango and tamarind wood burns in a clay chulha. It is slower than gas, and it gives the bhakri and the kombdi rassa their smoky edge.", image: img("campfire"), alt: "Flames rising from a wood fire at night" },
  { title: "Serve", icon: CookingPot, text: "Brought to the table in brass and on banana leaf, with the story of each dish if you want it, and second helpings either way.", image: img("thali"), alt: "A full Maharashtrian thali with small bowls of curries and breads" },
]

/**
 * Pinned scroll sequence on desktop: images crossfade and settle in scale while
 * the step text swaps. Mobile and reduced motion get a stacked list instead.
 */
export function FarmToPlate() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const pinEl = root.current?.querySelector<HTMLElement>("[data-pin]")
        if (!pinEl) return
        const imgs = gsap.utils.toArray<HTMLElement>("[data-step-img]")
        const texts = gsap.utils.toArray<HTMLElement>("[data-step-text]")
        const dots = gsap.utils.toArray<HTMLElement>("[data-step-dot]")

        gsap.set(imgs.slice(1), { opacity: 0, scale: 1.18 })
        gsap.set(texts.slice(1), { opacity: 0, yPercent: 30 })
        gsap.set(dots.slice(1), { opacity: 0.3 })

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${window.innerHeight * (STEPS.length - 1) * 1.1}`,
            pin: true,
            scrub: 1,
            snap: { snapTo: 1 / (STEPS.length - 1), duration: { min: 0.3, max: 0.9 }, ease: "power2.inOut" },
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo("[data-step-bar]", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: STEPS.length - 1 }, 0)
        for (let i = 1; i < STEPS.length; i++) {
          const at = i - 1
          tl.to(imgs[i - 1], { opacity: 0, scale: 0.94, duration: 0.6 }, at + 0.2)
            .to(imgs[i], { opacity: 1, scale: 1, duration: 0.8 }, at + 0.1)
            .to(texts[i - 1], { opacity: 0, yPercent: -30, duration: 0.5 }, at + 0.2)
            .to(texts[i], { opacity: 1, yPercent: 0, duration: 0.6 }, at + 0.4)
            .to(dots[i], { opacity: 1, duration: 0.3 }, at + 0.4)
        }
      })
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} aria-label="From farm to plate" className="bg-primary text-primary-foreground">
      {/* Desktop: pinned sequence */}
      <div data-pin className="hidden h-svh items-center motion-safe:lg:flex">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-16 px-6">
          <div className="col-span-5 flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.3em] text-primary-foreground/70 uppercase">From farm to plate</p>
              <h2 className="text-5xl font-semibold tracking-tight">One morning in the kitchen</h2>
            </div>
            <div className="flex gap-8">
              <div className="relative w-0.5 shrink-0 rounded-full bg-primary-foreground/20">
                <span data-step-bar className="absolute inset-0 origin-top rounded-full bg-primary-foreground" />
              </div>
              <div className="grid flex-1">
                {STEPS.map((s, i) => {
                  const IconCmp = s.icon
                  return (
                    <div key={s.title} data-step-text className="col-start-1 row-start-1 flex flex-col gap-4">
                      <span className="flex items-center gap-4 text-sm font-semibold text-primary-foreground/70">
                        <span className="grid size-12 place-items-center rounded-full bg-primary-foreground/10">
                          <IconCmp size={22} weight="duotone" aria-hidden />
                        </span>
                        Step {i + 1} of {STEPS.length}
                      </span>
                      <h3 className="text-4xl font-semibold tracking-tight">{s.title}</h3>
                      <p className="max-w-md text-lg text-primary-foreground/80">{s.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>
            <ol className="flex gap-2" aria-hidden>
              {STEPS.map((s, i) => (
                <li key={s.title} data-step-dot className="text-sm font-semibold">
                  {i > 0 && <span className="pr-2 text-primary-foreground/40">/</span>}
                  {s.title}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative col-span-6 col-start-7 aspect-[4/5] max-h-[80svh] overflow-hidden rounded-3xl">
            {STEPS.map((s, i) => (
              <img
                key={s.title}
                data-step-img
                src={s.image}
                alt={s.alt}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 size-full object-cover will-change-transform"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile and reduced motion: stacked steps */}
      <div className="mx-auto flex max-w-2xl flex-col gap-16 px-6 py-24 motion-safe:lg:hidden">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary-foreground/70 uppercase">From farm to plate</p>
          <h2 className="text-4xl font-semibold tracking-tight">One morning in the kitchen</h2>
        </div>
        <ol className="flex flex-col gap-16">
          {STEPS.map((s, i) => {
            const IconCmp = s.icon
            return (
              <li key={s.title}>
                <Reveal className="flex flex-col gap-6">
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                    <img src={s.image} alt={s.alt} loading="lazy" decoding="async" className="size-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/70">
                      <IconCmp size={18} weight="duotone" aria-hidden />
                      Step {i + 1}
                    </span>
                    <h3 className="text-3xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="text-base text-primary-foreground/80">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
