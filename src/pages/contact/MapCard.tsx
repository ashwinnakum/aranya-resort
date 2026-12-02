import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, MapPin } from "@phosphor-icons/react"
import { SITE } from "@/data/site"

/** "18.4977° N, 73.4239° E" → "18.4977,73.4239" (S and W become negative). */
function toLatLng(coords: string) {
  const parts = [...coords.matchAll(/([\d.]+)°\s*([NSEW])/g)].map(([, n, dir]) =>
    dir === "S" || dir === "W" ? `-${n}` : n
  )
  return parts.join(",")
}

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(toLatLng(SITE.coordinates))}`

/** Hand drawn style map: contour lines, the lake, the ghat road, and a pulsing pin. */
export function MapCard() {
  const reduce = useReducedMotion()
  return (
    <figure className="group overflow-hidden rounded-3xl border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" role="img" aria-label="Stylised map of the Mulshi ridge, the lake and the road up to Aranya">
          {/* Contours */}
          <g fill="none" stroke="var(--color-forest)" strokeOpacity="0.16" strokeWidth="1.2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse key={i} cx="250" cy="120" rx={40 + i * 30} ry={26 + i * 20} transform="rotate(-14 250 120)" />
            ))}
            {[0, 1, 2].map((i) => (
              <ellipse key={`b${i}`} cx="70" cy="250" rx={30 + i * 22} ry={18 + i * 14} />
            ))}
          </g>
          {/* Lake */}
          <path
            d="M0 200 C40 180 70 196 110 186 C150 176 160 210 130 226 C100 242 60 230 30 250 C14 260 0 258 0 258 Z"
            fill="var(--color-forest)"
            fillOpacity="0.14"
          />
          <text x="22" y="222" fontSize="10" fontWeight="600" fill="var(--color-forest)" fillOpacity="0.6" letterSpacing="2">
            MULSHI LAKE
          </text>
          {/* Road, drawn in when it scrolls into view */}
          <motion.path
            d="M400 286 C340 280 320 250 290 246 C250 240 260 206 230 196 C206 188 220 160 244 150"
            fill="none"
            stroke="var(--color-clay)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1 0"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 2.2, ease: [0.32, 0.72, 0, 1] }}
          />
          <text x="300" y="276" fontSize="10" fontWeight="600" fill="var(--color-clay)" letterSpacing="1">
            To Pune, 58 km
          </text>
        </svg>

        {/* Pin sits where the road ends (244,150 in a 400×300 box) */}
        <div className="absolute" style={{ left: "61%", top: "50%" }}>
          <span className="absolute grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center" aria-hidden>
            {!reduce &&
              [0, 1].map((k) => (
                <motion.span
                  key={k}
                  className="absolute inset-0 rounded-full bg-clay/40"
                  initial={{ transform: "scale(0.6)", opacity: 0.8 }}
                  animate={{ transform: "scale(2.4)", opacity: 0 }}
                  transition={{ duration: 2.4, delay: k * 1.2, repeat: Infinity, ease: [0.32, 0.72, 0, 1] }}
                />
              ))}
            <span className="relative grid size-10 place-items-center rounded-full bg-clay text-white shadow-lg shadow-black/20">
              <MapPin className="size-5" weight="fill" />
            </span>
          </span>
          <span className="absolute top-8 left-0 -translate-x-1/2 rounded-full bg-card px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-md">
            Aranya
          </span>
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold">Kurdugad Ridge, Mulshi</span>
          <span className="text-xs text-muted-foreground tabular-nums">{SITE.coordinates}</span>
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-[background-color,transform] duration-300 hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97]"
        >
          Open in Google Maps
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" weight="bold" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  )
}
