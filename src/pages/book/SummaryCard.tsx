import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { DateRange } from "react-day-picker"
import { CalendarBlank, HouseLine, Users } from "@phosphor-icons/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Villa } from "@/data/site"
import { AnimatedINR, FLUID, altFor } from "@/pages/stays/shared"
import { fmtDay, plural, type Quote } from "./pricing"

interface Props {
  villa?: Villa
  range?: DateRange
  guests: number
  q: Quote
}

const datesText = (range?: DateRange) =>
  range?.from && range?.to ? `${fmtDay(range.from)} to ${fmtDay(range.to)}` : range?.from ? `${fmtDay(range.from)}, pick a check out` : "Dates not chosen yet"

/** Sticky desktop summary: villa photo, dates and a running total through every step. */
export function SummaryCard({ villa, range, guests, q }: Props) {
  const reduce = useReducedMotion()
  return (
    <Card className="gap-0 overflow-hidden rounded-3xl p-0 shadow-xl shadow-foreground/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <AnimatePresence initial={false} mode="popLayout">
          {villa ? (
            <motion.img
              key={villa.slug}
              src={villa.image}
              alt={altFor(villa.image, villa.name)}
              className="absolute inset-0 size-full object-cover"
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "scale(1.08)" }}
              animate={{ opacity: 1, transform: "scale(1)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: FLUID }}
            />
          ) : (
            <motion.div key="none" className="absolute inset-0 grid place-items-center text-muted-foreground" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HouseLine className="size-10" aria-hidden />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <CardHeader className="p-6 pb-0">
        <p className="text-xs font-semibold tracking-widest text-clay uppercase">Your stay</p>
        <CardTitle className="text-2xl font-semibold tracking-tight">{villa?.name ?? "Choose a villa"}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-6">
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><CalendarBlank aria-hidden />{datesText(range)}{q.nights > 0 && `, ${plural(q.nights, "night")}`}</li>
          <li className="flex items-center gap-2"><Users aria-hidden />{plural(guests, "guest")}</li>
        </ul>
        <Separator />
        <PriceLines villa={villa} q={q} />
      </CardContent>
    </Card>
  )
}

export function PriceLines({ villa, q }: { villa?: Villa; q: Quote }) {
  const reduce = useReducedMotion()
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">
          {villa && q.nights > 0 ? `Room, ${plural(q.nights, "night")}` : "Room"}
        </dt>
        <dd><AnimatedINR value={q.room} /></dd>
      </div>
      <AnimatePresence initial={false}>
        {q.addOns.map(({ addOn, cost }) => (
          <motion.div
            key={addOn.id}
            className="flex justify-between gap-4 overflow-hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: FLUID }}
          >
            <dt className="text-muted-foreground">{addOn.label}</dt>
            <dd><AnimatedINR value={cost} /></dd>
          </motion.div>
        ))}
      </AnimatePresence>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">GST 18%</dt>
        <dd><AnimatedINR value={q.gst} /></dd>
      </div>
      <Separator className="my-2" />
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-base font-semibold">Total</dt>
        <dd className="text-2xl font-semibold tracking-tight"><AnimatedINR value={q.total} /></dd>
      </div>
    </dl>
  )
}

/** Mobile: compact strip with thumbnail, dates and total above the steps. */
export function MobileSummary({ villa, range, q }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border bg-card p-2 lg:hidden">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-muted">
        {villa ? (
          <img src={villa.image} alt={altFor(villa.image, villa.name)} className="size-full object-cover" />
        ) : (
          <HouseLine className="absolute inset-0 m-auto size-6 text-muted-foreground" aria-hidden />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base font-semibold">{villa?.name ?? "Choose a villa"}</span>
        <span className="truncate text-xs text-muted-foreground">{datesText(range)}</span>
      </div>
      <div className="flex flex-col items-end pr-2">
        <span className="text-xs text-muted-foreground">Total</span>
        <AnimatedINR value={q.total} className="text-base font-semibold" />
      </div>
    </div>
  )
}
