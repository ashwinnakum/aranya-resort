import { useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Reveal, SplitHeading } from "@/components/motion/primitives"
import { gsap, useGSAP } from "@/lib/gsap"
import { DAY_MOMENTS } from "@/data/site"
import { cn } from "@/lib/utils"
import { DESKTOP_MOTION, Eyebrow, useMediaQuery } from "./shared"

/*
 * The signature section. Scroll drives one day on the ridge: the sky moves
 * from dawn to night, the sun arcs and sets, the moon and stars come out,
 * and the four day moments crossfade in step. Gradients are allowed here
 * only, because the changing sky is the concept.
 */

const SKIES = [
  "linear-gradient(to bottom, #e8a9a0 0%, #f5cbb4 50%, #fde6cf 100%)", // dawn
  "linear-gradient(to bottom, #8fbadb 0%, #c2dbeb 50%, #eaf1f1 100%)", // day
  "linear-gradient(to bottom, #3b2a57 0%, #9a4f5c 50%, #df8a55 100%)", // dusk
  "linear-gradient(to bottom, #060a1b 0%, #111a3b 55%, #1f2752 100%)", // night
]
const RIDGE = ["#5b4a55", "#2f4a3a", "#2a1d31", "#04060e"]
const RIDGE_BACK = ["#8a6f72", "#5b7a68", "#4b2f45", "#0b1022"]
const LABELS = ["Dawn", "Day", "Dusk", "Night"]
const IMAGE_ALT = [
  "A guest doing yoga beside a still lake at first light",
  "An infinity pool on the cliff edge looking over green forest",
  "Smooth warm basalt stones laid out for a spa ritual",
  "The Milky Way over the ridge on a clear night",
]
const DARK_TEXT = "#1e2a22"
const LIGHT_TEXT = "#f6f1e8"

// Deterministic star field (no Math.random during render)
const STARS = Array.from({ length: 56 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    left: r(1) * 100,
    top: r(2) * 62,
    size: r(3) > 0.85 ? 3 : r(3) > 0.5 ? 2 : 1,
    duration: 2.4 + r(4) * 3.6,
    delay: r(5) * 4,
  }
})

const RIDGE_FRONT_D =
  "M0 120 Q 180 60 360 100 T 720 90 T 1080 60 T 1440 100 V240 H0Z"
const RIDGE_BACK_D =
  "M0 80 Q 160 30 320 70 T 640 50 T 960 80 T 1260 30 T 1440 60 V240 H0Z"

export function OneDay() {
  const pinned = useMediaQuery(DESKTOP_MOTION)
  return pinned ? <OneDayPinned /> : <OneDayStacked />
}

function OneDayPinned() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const skies = q("[data-sky]")
      const moments = q("[data-moment]")
      const photos = q("[data-photo]")
      const labels = q("[data-rail-label]")
      const ridgeFront = q("[data-ridge-front]")
      const ridgeBack = q("[data-ridge-back]")

      gsap.set(skies.slice(1), { opacity: 0 })
      gsap.set(moments.slice(1), { opacity: 0, y: 40, filter: "blur(8px)" })
      gsap.set(photos.slice(1), { clipPath: "inset(100% 0% 0% 0%)" })
      gsap.set(labels.slice(1), { opacity: 0.45 })

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q("[data-pin]")[0],
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      })

      // Three handovers, centred at 1, 2 and 3 on a 0 to 4 timeline.
      ;[1, 2, 3].forEach((t, i) => {
        const k = i + 1
        const at = t - 0.3
        // Dusk sky lands early so the text colour flips over an already dark sky
        tl.to(
          skies[k],
          { opacity: 1, duration: k === 2 ? 0.5 : 0.6, ease: "sine.inOut" },
          k === 2 ? t - 0.45 : at
        )
        tl.to(
          moments[k - 1],
          {
            opacity: 0,
            y: -40,
            filter: "blur(8px)",
            duration: 0.3,
            ease: "power2.in",
          },
          at
        )
        tl.to(
          moments[k],
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.35,
            ease: "power3.out",
          },
          t
        )
        tl.fromTo(
          photos[k],
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.6,
            ease: "power3.inOut",
          },
          at
        )
        tl.fromTo(
          photos[k].querySelector("img"),
          { scale: 1.25 },
          { scale: 1, duration: 0.8, ease: "power3.out" },
          at
        )
        tl.to(ridgeFront, { fill: RIDGE[k], duration: 0.6 }, at)
        tl.to(ridgeBack, { fill: RIDGE_BACK[k], duration: 0.6 }, at)
        tl.to(labels[k - 1], { opacity: 0.45, duration: 0.2 }, t - 0.1)
        tl.to(labels[k], { opacity: 1, duration: 0.2 }, t - 0.1)
      })

      // Text turns light in the gap between moments, once the dusk sky is in
      tl.to(q("[data-ink]"), { color: LIGHT_TEXT, duration: 0.08 }, 1.94)

      // Sun: rises left, arcs over, sets behind the ridge
      tl.fromTo(
        q("[data-sun-arm]"),
        { rotation: -74 },
        { rotation: 64, duration: 2.5, ease: "sine.inOut" },
        0
      )
      tl.to(
        q("[data-sun-arm]"),
        { rotation: 96, duration: 0.6, ease: "sine.in" },
        2.5
      )
      tl.to(
        q("[data-sun]"),
        {
          backgroundColor: "#fff4cf",
          boxShadow: "0 0 120px 40px rgba(255,236,170,0.55)",
          duration: 0.8,
        },
        0.4
      )
      tl.to(
        q("[data-sun]"),
        {
          backgroundColor: "#ff9b5c",
          boxShadow: "0 0 140px 60px rgba(255,140,80,0.5)",
          duration: 0.8,
        },
        1.6
      )

      // Night: moon climbs, stars fade in
      tl.fromTo(
        q("[data-moon-arm]"),
        { rotation: -40 },
        // Ends right of centre, in open sky between the text and the photo
        { rotation: 12, duration: 1.2, ease: "sine.out" },
        2.8
      )
      tl.fromTo(
        q("[data-moon]"),
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        2.8
      )
      tl.fromTo(
        q("[data-stars]"),
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        2.7
      )

      tl.fromTo(
        q("[data-rail-fill]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 4 },
        0
      )
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      aria-labelledby="day-title"
      className="relative bg-night"
    >
      <div data-pin className="relative h-svh overflow-hidden">
        {/* Sky */}
        {SKIES.map((bg, i) => (
          <div
            key={i}
            data-sky
            aria-hidden
            className="absolute inset-0"
            style={{ backgroundImage: bg }}
          />
        ))}

        {/* Stars */}
        <div data-stars aria-hidden className="absolute inset-0 opacity-0">
          {STARS.map((s, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
              }}
              animate={reduce ? undefined : { opacity: [0.25, 1, 0.25] }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                repeat: Infinity,
                ease: [0.32, 0.72, 0, 1],
              }}
            />
          ))}
        </div>

        {/* Sun on a long arm pivoting from below the horizon */}
        <div
          data-sun-arm
          aria-hidden
          className="absolute bottom-[-30svh] left-1/2 h-[96svh] w-0 origin-bottom"
        >
          <div
            data-sun
            className="absolute top-0 left-0 size-24 -translate-x-1/2 rounded-full"
            style={{
              backgroundColor: "#ffd2a6",
              boxShadow: "0 0 100px 30px rgba(255,190,150,0.55)",
            }}
          />
        </div>

        {/* Moon */}
        <div
          data-moon-arm
          aria-hidden
          className="absolute bottom-[-30svh] left-1/2 h-[110svh] w-0 origin-bottom"
        >
          <div
            data-moon
            className="absolute top-0 left-0 size-16 -translate-x-1/2 rounded-full opacity-0"
            style={{
              backgroundColor: "#f1ecdf",
              boxShadow:
                "0 0 60px 16px rgba(220,225,255,0.25), inset -10px -6px 0 0 #d9d2c0",
            }}
          />
        </div>

        {/* Ridge silhouette */}
        <svg
          aria-hidden
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[30svh] w-full"
        >
          <path data-ridge-back d={RIDGE_BACK_D} fill={RIDGE_BACK[0]} />
          <path
            data-ridge-front
            d={RIDGE_FRONT_D}
            fill={RIDGE[0]}
            transform="translate(0 40)"
          />
        </svg>

        {/* Content */}
        <div className="relative mx-auto grid h-full max-w-7xl grid-cols-12 items-center gap-8 px-6 pt-24 pb-24">
          <div
            data-ink
            className="col-span-6 flex flex-col gap-8 lg:col-span-5"
            style={{ color: DARK_TEXT }}
          >
            <div className="flex flex-col gap-4">
              <Eyebrow>A day on the ridge</Eyebrow>
              <h2
                id="day-title"
                className="text-4xl font-semibold tracking-tight lg:text-5xl"
              >
                One day at Aranya
              </h2>
            </div>
            <div className="relative min-h-72">
              {DAY_MOMENTS.map((m) => (
                <article
                  key={m.time}
                  data-moment
                  className="absolute inset-0 flex flex-col gap-4"
                >
                  <p
                    className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {m.clock}
                  </p>
                  <h3 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                    {m.title}
                  </h3>
                  <p className="max-w-[440px] text-lg opacity-85">{m.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="col-span-6 col-start-7 flex justify-end">
            <div className="relative aspect-[4/5] h-[min(560px,56svh)] overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
              {DAY_MOMENTS.map((m, i) => (
                <div
                  key={m.time}
                  data-photo
                  className="absolute inset-0 overflow-hidden"
                >
                  <img
                    src={m.image}
                    alt={IMAGE_ALT[i]}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover will-change-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress rail: always light, it sits on the dark ridge */}
        <div className="absolute inset-x-0 bottom-8 mx-auto max-w-7xl px-6 text-sand">
          <div className="relative h-px w-full bg-white/25">
            <div
              data-rail-fill
              className="absolute inset-0 origin-left bg-white"
            />
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-4">
            {DAY_MOMENTS.map((m, i) => (
              <li key={m.time} data-rail-label className="flex flex-col gap-1">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase">
                  {LABELS[i]}
                </span>
                <span
                  className="text-sm opacity-75"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {m.clock}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/** Mobile and reduced motion: four stacked cards, each with its own static sky. */
function OneDayStacked() {
  return (
    <section aria-labelledby="day-title" className="bg-background py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-4">
          <Eyebrow>A day on the ridge</Eyebrow>
          <SplitHeading className="text-4xl font-semibold tracking-tight md:text-5xl">
            <span id="day-title">One day at Aranya</span>
          </SplitHeading>
        </div>
        <ol className="grid gap-6 md:grid-cols-2">
          {DAY_MOMENTS.map((m, i) => {
            const light = i >= 2
            return (
              <Reveal as="li" key={m.time}>
                <article
                  className={cn(
                    "flex flex-col gap-6 overflow-hidden rounded-3xl p-6",
                    light ? "text-sand" : "text-foreground"
                  )}
                  style={{ backgroundImage: SKIES[i] }}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <img
                      src={m.image}
                      alt={IMAGE_ALT[i]}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80">
                      {LABELS[i]} · {m.clock}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {m.title}
                    </h3>
                    <p className="text-base opacity-90">{m.text}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
