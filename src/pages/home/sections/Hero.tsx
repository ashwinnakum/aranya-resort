import { useRef } from "react"
import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import { Star } from "@phosphor-icons/react"
import { SplitHeading, Reveal } from "@/components/motion/primitives"
import { gsap, useGSAP } from "@/lib/gsap"
import { SITE, img } from "@/data/site"
import { BookCta } from "./shared"

const FLUID = [0.32, 0.72, 0, 1] as const

/*
 * Ridges share one box: 50svh tall, pushed 20svh below the fold, so the
 * visible part is the top 60% of the viewBox. The extra height keeps the
 * bottom covered while the layers drift upward on scroll.
 */
const RIDGES = [
  {
    id: "far",
    fill: "#5d7566",
    opacity: 0.7,
    d: "M0 70 Q 110 20 230 60 T 470 40 T 700 90 T 930 30 T 1180 80 T 1440 40 V400 H0Z",
  },
  {
    id: "mid",
    fill: "#2f4a3a",
    opacity: 0.92,
    d: "M0 140 Q 150 90 300 130 T 600 110 T 860 150 T 1120 90 T 1440 130 V400 H0Z",
  },
  {
    id: "near",
    fill: "var(--sand)",
    opacity: 1,
    d: "M0 140 Q 160 110 320 150 T 600 190 T 720 208 T 880 180 T 1160 130 T 1440 160 V400 H0Z",
  },
] as const

const MIST = [
  {
    className: "top-[38%] left-[-20%] h-40 w-[70vw]",
    from: "-6%",
    to: "10%",
    duration: 38,
  },
  {
    className: "top-[56%] right-[-25%] h-48 w-[80vw]",
    from: "8%",
    to: "-10%",
    duration: 46,
  },
  {
    className: "top-[66%] left-[10%] h-32 w-[60vw]",
    from: "-4%",
    to: "12%",
    duration: 32,
  },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = (end = "bottom top") => ({
          trigger: root.current,
          start: "top top",
          end,
          scrub: true,
        })
        gsap.to("[data-hero-photo]", {
          scale: 1.14,
          yPercent: 8,
          ease: "none",
          scrollTrigger: st(),
        })
        gsap.to("[data-ridge='far']", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: st(),
        })
        gsap.to("[data-ridge='mid']", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: st(),
        })
        gsap.to("[data-ridge='near']", {
          yPercent: -26,
          ease: "none",
          scrollTrigger: st(),
        })
        gsap.to("[data-hero-content]", {
          y: -96,
          opacity: 0,
          ease: "none",
          scrollTrigger: st("65% top"),
        })
      })
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="night relative h-svh min-h-[640px] overflow-hidden bg-night text-white"
    >
      <div data-hero-photo className="absolute inset-0 will-change-transform">
        <img
          src={img("hero")}
          alt="Forested ridges of the Western Ghats rising out of a sea of morning cloud"
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-night/45" aria-hidden />

      {/* Drifting mist: soft blurred shapes, slow and endless */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {MIST.map((m, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-white/20 blur-3xl ${m.className}`}
            initial={{ transform: `translateX(${m.from})` }}
            animate={
              reduce
                ? undefined
                : {
                    transform: [`translateX(${m.from})`, `translateX(${m.to})`],
                  }
            }
            transition={{
              duration: m.duration,
              ease: FLUID,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        ))}
      </div>

      {RIDGES.map((r) => (
        <svg
          key={r.id}
          data-ridge={r.id}
          aria-hidden
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-[20svh] h-[50svh] w-full will-change-transform"
        >
          <path d={r.d} fill={r.fill} opacity={r.opacity} />
        </svg>
      ))}

      <div
        data-hero-content
        className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-24 pb-[24svh]"
      >
        <Reveal delay={0.5} y={24}>
          <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-white/80 uppercase">
            Mulshi, Western Ghats
          </p>
        </Reveal>
        <SplitHeading
          as="h1"
          trigger="load"
          delay={0.6}
          className="max-w-[680px] text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          <span id="hero-title">Wake up above the clouds</span>
        </SplitHeading>
        <Reveal delay={0.95} y={24}>
          <p className="mt-6 max-w-[520px] text-lg text-white/85 md:text-xl">
            {SITE.tagline}. Two hours from Pune.
          </p>
        </Reveal>
        <Reveal delay={1.1} y={24}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BookCta />
            <Link
              to="/stays"
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-base font-semibold text-white transition-colors duration-500 ease-fluid hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
            >
              Explore stays
            </Link>
          </div>
        </Reveal>
        <Reveal delay={1.25} y={16}>
          <p className="mt-8 flex items-center gap-2 text-sm text-white/75">
            <Star weight="fill" className="text-[#f3c77a]" aria-hidden />
            Rated 4.9 by 1,284 guests · demo data
          </p>
        </Reveal>

        {/* Scroll cue */}
        <div
          aria-hidden
          className="absolute bottom-[8svh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-white/70"
        >
          <span className="text-xs font-semibold tracking-[0.3em] uppercase">
            Scroll
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/25">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-white"
              initial={{ transform: "translateY(-100%)" }}
              animate={
                reduce
                  ? { transform: "translateY(50%)" }
                  : { transform: ["translateY(-100%)", "translateY(200%)"] }
              }
              transition={{
                duration: 2.2,
                ease: FLUID,
                repeat: reduce ? 0 : Infinity,
                repeatDelay: 0.4,
              }}
            />
          </span>
        </div>
      </div>
    </section>
  )
}
