import { useRef } from "react"
import { Link } from "react-router"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { ArrowRight, Check, Mountains, Ruler, Users } from "@phosphor-icons/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MaskImage } from "@/components/motion/primitives"
import { Magnetic } from "@/components/motion/MagneticButton"
import { formatINR, type Villa } from "@/data/site"
import { cn } from "@/lib/utils"
import { altFor, FLUID } from "./shared"

/**
 * One editorial row: big image on one side (clip reveal + slow parallax),
 * story on the other. Rows alternate sides on desktop.
 */
export function VillaRow({ villa, index, flip }: { villa: Villa; index: number; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"])

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
      <Link
        to={`/stays/${villa.slug}`}
        aria-label={`View ${villa.name}`}
        className={cn(
          "group relative block overflow-hidden rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:col-span-7",
          flip && "lg:order-2"
        )}
      >
        <div ref={ref} className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
          <motion.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0">
            <div className="size-full transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
              <MaskImage src={villa.image} alt={altFor(villa.image, villa.name)} direction={flip ? "right" : "left"} className="size-full" />
            </div>
          </motion.div>
          <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold tracking-widest text-white uppercase backdrop-blur-md">
            {villa.view}
          </span>
        </div>
      </Link>

      <motion.div
        className={cn("flex flex-col gap-6 lg:col-span-5", flip && "lg:order-1")}
        initial={reduce ? false : { opacity: 0, transform: "translateY(48px)", filter: "blur(10px)" }}
        whileInView={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1, delay: 0.2, ease: FLUID }}
      >
        <span className="text-sm font-semibold tabular-nums text-clay">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">{villa.name}</h3>
        <p className="text-lg text-muted-foreground">{villa.short}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Key facts">
          <li><Badge variant="secondary" className="h-8 gap-2 px-3 text-sm"><Ruler aria-hidden />{villa.size} m²</Badge></li>
          <li><Badge variant="secondary" className="h-8 gap-2 px-3 text-sm"><Users aria-hidden />Up to {villa.guests} guests</Badge></li>
          <li><Badge variant="secondary" className="h-8 gap-2 px-3 text-sm"><Mountains aria-hidden />{villa.view}</Badge></li>
        </ul>

        <ul className="flex flex-col gap-2">
          {villa.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-base">
              <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary">
                <Check weight="bold" className="size-3" aria-hidden />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6 border-t pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="flex flex-col">
            <span className="text-sm text-muted-foreground">From</span>
            <span className="text-3xl font-semibold tracking-tight tabular-nums">
              {formatINR(villa.pricePerNight)}
              <span className="text-base font-normal text-muted-foreground"> / night</span>
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
              <Link to={`/stays/${villa.slug}`}>View villa</Link>
            </Button>
            <Magnetic>
              <Button asChild className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
                <Link to={`/book?villa=${villa.slug}`}>
                  Book
                  <ArrowRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
