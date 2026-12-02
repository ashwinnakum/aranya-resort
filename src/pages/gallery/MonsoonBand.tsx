import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { img } from "@/data/site"
import { Reveal, SplitHeading } from "@/components/motion/primitives"

const SLIDES = [
  { src: img("waterfall-steps"), alt: "Water tumbling down stepped rocks in the monsoon" },
  { src: img("misty-peaks"), alt: "Clouds rolling over the peaks of the Ghats" },
  { src: img("ghats-valley"), alt: "A deep green valley in the Western Ghats after rain" },
]
const HOLD = 6500

/** Slow Ken Burns crossfade loop. Pauses off screen; reduced motion keeps only the fade. */
export function MonsoonBand() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!inView) return
    const t = window.setTimeout(() => setI((n) => (n + 1) % SLIDES.length), HOLD)
    return () => window.clearTimeout(t)
  }, [inView, i])

  const slide = SLIDES[i]
  // Alternate the drift direction so consecutive slides do not feel repeated.
  const origin = ["30% 40%", "70% 60%", "50% 30%"][i]

  return (
    <section ref={ref} aria-label="Monsoon in motion" className="night relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading="lazy"
            decoding="async"
            style={{ transformOrigin: origin }}
            className="absolute inset-0 size-full object-cover"
            initial={{ opacity: 0, transform: "scale(1)" }}
            animate={{ opacity: 1, transform: reduce ? "scale(1)" : "scale(1.14)" }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.8, ease: [0.32, 0.72, 0, 1] },
              transform: { duration: (HOLD + 1800) / 1000, ease: "linear" },
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50" aria-hidden />
      </div>

      <div className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-end gap-6 px-6 py-24 text-white">
        <Reveal y={24}>
          <p className="text-xs font-semibold tracking-[0.3em] text-white/80 uppercase">June to September</p>
        </Reveal>
        <SplitHeading className="max-w-3xl text-4xl font-semibold tracking-tight md:text-7xl">
          Monsoon in motion
        </SplitHeading>
        <Reveal delay={0.2} y={24}>
          <p className="max-w-xl text-lg text-white/85">
            For four months the ridge is never still. Clouds pour over the edge, 30 waterfalls wake up across the valley, and
            the forest grows loud enough to hear from bed.
          </p>
        </Reveal>
        <div className="flex gap-2 pt-4" role="tablist" aria-label="Monsoon photos">
          {SLIDES.map((s, n) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={`Show photo ${n + 1} of ${SLIDES.length}`}
              onClick={() => setI(n)}
              className="group grid h-8 w-12 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/30 transition-colors group-hover:bg-white/50">
                {n === i && (
                  <motion.span
                    key={`${s.src}-${i}`}
                    className="absolute inset-0 origin-left bg-white"
                    initial={{ transform: "scaleX(0)" }}
                    animate={{ transform: inView ? "scaleX(1)" : "scaleX(0)" }}
                    transition={{ duration: HOLD / 1000, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
