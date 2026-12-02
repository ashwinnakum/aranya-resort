import { useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import { AirplaneLanding, Car, Train } from "@phosphor-icons/react"
import {
  RevealGroup,
  RevealItem,
  SplitHeading,
  Reveal,
} from "@/components/motion/primitives"
import { Separator } from "@/components/ui/separator"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { formatINR } from "@/data/site"
import { Eyebrow } from "./shared"

// From FAQS: road times and transfer prices
const ROUTES = [
  { icon: Car, from: "Pune", detail: "1 h 40 min by road" },
  { icon: Car, from: "Mumbai", detail: "3 h 20 min by road" },
  {
    icon: AirplaneLanding,
    from: "Pune airport transfer",
    detail: `${formatINR(3850)} each way`,
  },
  {
    icon: Train,
    from: "Lonavala station transfer",
    detail: `${formatINR(2400)} each way`,
  },
]

const ROUTE_D =
  "M452 356 C 410 372, 392 318, 352 324 S 300 372, 262 344 S 236 292, 206 300 S 176 262, 196 240 S 150 214, 132 228"
const PUNE = { x: 452, y: 356 }
const ARANYA = { x: 132, y: 228 }

export function GettingHere() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const mask = root.current?.querySelector("[data-route-mask]")
      if (!mask) return
      if (prefersReducedMotion()) {
        gsap.set(mask, { attr: { "stroke-dashoffset": 0 } })
        return
      }
      gsap.fromTo(
        mask,
        { attr: { "stroke-dashoffset": 1 } },
        {
          attr: { "stroke-dashoffset": 0 },
          ease: "none",
          scrollTrigger: {
            trigger: root.current?.querySelector("[data-map]"),
            start: "top 75%",
            end: "bottom 55%",
            scrub: 1,
          },
        }
      )
      gsap.fromTo(
        "[data-aranya-pin]",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-map]",
            start: "45% 60%",
            end: "bottom 55%",
            scrub: 1,
          },
        }
      )
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      aria-labelledby="here-title"
      className="bg-background py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Eyebrow>Getting here</Eyebrow>
            <SplitHeading className="max-w-[520px] text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="here-title">Close to the city, far from its noise</span>
            </SplitHeading>
            <Reveal y={24}>
              <p className="max-w-[480px] text-lg text-muted-foreground">
                The last 6 km is a quiet ghat road through the forest. Any car
                can manage it, and most guests slow down anyway.
              </p>
            </Reveal>
          </div>
          <RevealGroup className="flex flex-col">
            {ROUTES.map((r) => (
              <RevealItem key={r.from} className="flex flex-col">
                <Separator />
                <div className="flex items-center gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-forest">
                    <r.icon weight="duotone" className="size-5" aria-hidden />
                  </span>
                  <span className="flex-1 text-base font-semibold">
                    {r.from}
                  </span>
                  <span
                    className="text-base text-muted-foreground"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {r.detail}
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="text-sm text-muted-foreground">
            Book transfers at least 48 hours ahead.
          </p>
        </div>

        <Reveal y={48}>
          <div
            data-map
            className="relative overflow-hidden rounded-3xl bg-mist"
          >
            <svg
              viewBox="0 0 560 520"
              role="img"
              aria-label="Map showing the road from Pune west through the ghats to Aranya, beside Mulshi lake"
              className="block h-auto w-full"
            >
              <defs>
                <mask id="aranya-route-mask" maskUnits="userSpaceOnUse">
                  <path
                    data-route-mask
                    d={ROUTE_D}
                    fill="none"
                    stroke="white"
                    strokeWidth={10}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={1}
                  />
                </mask>
              </defs>

              {/* Contours */}
              <g
                fill="none"
                stroke="var(--forest)"
                strokeOpacity={0.12}
                strokeWidth={1}
              >
                <path d="M40 120 C 120 60, 220 90, 260 140 S 360 220, 300 260 S 120 260, 80 200 S 20 150, 40 120Z" />
                <path d="M80 140 C 140 100, 210 120, 236 150 S 300 210, 270 236 S 140 236, 110 196 S 70 160, 80 140Z" />
                <path d="M118 160 C 160 136, 200 146, 214 168 S 240 206, 220 216 S 150 214, 132 190 S 108 172, 118 160Z" />
                <path d="M330 60 C 420 40, 520 80, 520 150 S 440 220, 380 190 S 300 90, 330 60Z" />
                <path d="M360 90 C 420 76, 486 104, 486 146 S 434 186, 394 168 S 342 104, 360 90Z" />
                <path d="M60 420 C 140 380, 240 420, 220 470 S 80 500, 60 420Z" />
              </g>

              {/* Mulshi lake */}
              <path
                d="M60 300 C 90 270, 150 280, 170 300 S 230 320, 220 350 S 160 380, 120 368 S 40 340, 60 300Z"
                fill="#bdd2d2"
              />
              <text
                x={84}
                y={336}
                fontSize={12}
                fontWeight={600}
                fill="var(--forest)"
                fillOpacity={0.7}
              >
                Mulshi lake
              </text>

              {/* Route: faint track plus the dashed line that draws itself */}
              <path
                d={ROUTE_D}
                fill="none"
                stroke="var(--forest)"
                strokeOpacity={0.14}
                strokeWidth={6}
                strokeLinecap="round"
              />
              <path
                d={ROUTE_D}
                fill="none"
                stroke="var(--clay)"
                strokeWidth={3}
                strokeDasharray="2 8"
                strokeLinecap="round"
                mask="url(#aranya-route-mask)"
              />

              {/* Mumbai, off the map */}
              <g fill="var(--forest)" fillOpacity={0.75}>
                <path
                  d="M74 64 L 40 40 M40 40 L 52 40 M40 40 L 40 52"
                  stroke="var(--forest)"
                  strokeOpacity={0.6}
                  strokeWidth={1.5}
                  fill="none"
                  strokeLinecap="round"
                />
                <text x={80} y={60} fontSize={12} fontWeight={600}>
                  Mumbai · 3 h 20 min
                </text>
              </g>

              {/* Pune */}
              <circle cx={PUNE.x} cy={PUNE.y} r={7} fill="var(--forest)" />
              <circle
                cx={PUNE.x}
                cy={PUNE.y}
                r={14}
                fill="none"
                stroke="var(--forest)"
                strokeOpacity={0.3}
              />
              <text
                x={PUNE.x - 20}
                y={PUNE.y + 36}
                fontSize={14}
                fontWeight={700}
                fill="var(--forest)"
              >
                Pune
              </text>

              {/* Aranya pin */}
              <g data-aranya-pin>
                <motion.circle
                  cx={ARANYA.x}
                  cy={ARANYA.y}
                  r={10}
                  fill="var(--clay)"
                  fillOpacity={0.35}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                  animate={
                    reduce
                      ? undefined
                      : {
                          transform: ["scale(1)", "scale(3.2)"],
                          opacity: [0.8, 0],
                        }
                  }
                  transition={{
                    duration: 2.4,
                    ease: [0.32, 0.72, 0, 1],
                    repeat: Infinity,
                  }}
                />
                <circle
                  cx={ARANYA.x}
                  cy={ARANYA.y}
                  r={8}
                  fill="var(--clay)"
                  stroke="white"
                  strokeWidth={3}
                />
                <text
                  x={ARANYA.x - 26}
                  y={ARANYA.y - 22}
                  fontSize={16}
                  fontWeight={700}
                  fill="var(--forest)"
                >
                  Aranya
                </text>
              </g>

              {/* Compass */}
              <g
                transform="translate(508 470)"
                fill="var(--forest)"
                fillOpacity={0.6}
              >
                <path d="M0 -18 L 6 0 L 0 -4 L -6 0Z" />
                <text x={-4} y={16} fontSize={11} fontWeight={700}>
                  N
                </text>
              </g>
            </svg>
            <p className="absolute bottom-4 left-6 text-xs text-muted-foreground">
              Not to scale
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
