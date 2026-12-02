import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatINR, SITE, type Villa } from "@/data/site"
import type { Booking } from "@/state/AppState"
import { FLUID, altFor } from "@/pages/stays/shared"
import { fmtDay, parseParamDate, plural } from "./pricing"

/** Confirmation: a checkmark that draws itself, the reference, and a short summary. */
export function SuccessScreen({ booking, villa }: { booking: Booking; villa: Villa }) {
  const reduce = useReducedMotion()
  const from = parseParamDate(booking.checkIn)
  const to = parseParamDate(booking.checkOut)
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(32px)", filter: "blur(8px)" },
    animate: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease: FLUID },
  })

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center" role="status" aria-live="polite">
      <svg viewBox="0 0 96 96" className="size-24 text-primary" aria-hidden>
        <motion.circle
          cx="48" cy="48" r="44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: FLUID }}
          style={{ rotate: -90, transformOrigin: "50% 50%" }}
        />
        <motion.path
          d="M30 49 L43 62 L67 36" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.8, ease: FLUID }}
        />
      </svg>

      <motion.div {...rise(1.1)} className="flex flex-col gap-4">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Your stay is confirmed</h2>
        <p className="text-lg text-muted-foreground">
          We sent the details to {booking.email}. Our team will call you within a day to plan your arrival.
        </p>
      </motion.div>

      <motion.div {...rise(1.3)} className="flex flex-col items-center gap-2">
        <span className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">Booking reference</span>
        <span className="rounded-full bg-primary px-6 py-2 text-2xl font-semibold tracking-widest text-primary-foreground tabular-nums">{booking.id}</span>
      </motion.div>

      <motion.div {...rise(1.5)} className="w-full">
        <Card className="overflow-hidden rounded-3xl p-0 text-left">
          <CardContent className="flex flex-col gap-0 p-0 sm:flex-row">
            <img src={villa.image} alt={altFor(villa.image, villa.name)} className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:w-48" />
            <div className="flex flex-1 flex-col gap-2 p-6 text-sm">
              <span className="text-xl font-semibold">{villa.name}</span>
              <span className="text-muted-foreground">
                {from && to ? `${fmtDay(from)} to ${fmtDay(to)}` : ""}, {plural(booking.nights, "night")}, {plural(booking.guests, "guest")}
              </span>
              {booking.addOns.length > 0 && <span className="text-muted-foreground">With {booking.addOns.join(", ")}</span>}
              <Separator className="my-2" />
              <span className="flex justify-between text-base font-semibold">
                Total, paid at the resort <span className="tabular-nums">{formatINR(booking.total)}</span>
              </span>
              <span className="text-xs text-muted-foreground">Check in from {SITE.checkIn}. Breakfast is on us.</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div {...rise(1.7)} className="flex flex-col gap-2 sm:flex-row">
        <Button asChild className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
          <Link to="/account">
            View my bookings
            <ArrowRight data-icon="inline-end" aria-hidden />
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
          <Link to="/">Back to home</Link>
        </Button>
      </motion.div>
    </div>
  )
}
