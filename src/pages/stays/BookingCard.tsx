import { Link, useNavigate } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { DateRange } from "react-day-picker"
import { ArrowRight, Coffee, ShieldCheck } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import { formatINR, type Villa } from "@/data/site"
import { bookHref, fmtDay, nightsIn, plural, quote } from "@/pages/book/pricing"
import { AnimatedINR, DateRangeField, FLUID, GuestsSelect } from "./shared"

export interface StayDraft {
  range?: DateRange
  guests: number
  pickerOpen: boolean
}

/** Desktop booking card: dates, guests, live total with GST. */
export function BookingCard({
  villa,
  today,
  draft,
  setDraft,
}: {
  villa: Villa
  today: Date
  draft: StayDraft
  setDraft: (d: Partial<StayDraft>) => void
}) {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const q = quote({ villa, nights: nightsIn(draft.range), guests: draft.guests })
  const ready = q.nights > 0

  return (
    <Card className="rounded-3xl p-2 shadow-xl shadow-foreground/5">
      <CardHeader className="p-4">
        <CardTitle className="flex items-baseline gap-2">
          <span className="text-3xl font-semibold tracking-tight tabular-nums">{formatINR(villa.pricePerNight)}</span>
          <span className="text-base font-normal text-muted-foreground">/ night</span>
        </CardTitle>
        <CardDescription>Taxes shown before you confirm</CardDescription>
      </CardHeader>
      <CardContent className="px-4">
        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="villa-dates">Dates</FieldLabel>
            <DateRangeField
              id="villa-dates"
              range={draft.range}
              today={today}
              onChange={(range) => setDraft({ range })}
              open={draft.pickerOpen}
              onOpenChange={(pickerOpen) => setDraft({ pickerOpen })}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="villa-guests">Guests</FieldLabel>
            <GuestsSelect id="villa-guests" value={draft.guests} max={villa.guests} onChange={(guests) => setDraft({ guests })} />
          </Field>
        </FieldGroup>

        <AnimatePresence initial={false}>
          {ready && (
            <motion.div
              key="breakdown"
              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: FLUID }}
              className="overflow-hidden"
            >
              <dl className="flex flex-col gap-2 pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">
                    {formatINR(villa.pricePerNight)} × {plural(q.nights, "night")}
                  </dt>
                  <dd className="tabular-nums"><AnimatedINR value={q.room} /></dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">GST 18%</dt>
                  <dd className="tabular-nums"><AnimatedINR value={q.gst} /></dd>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between gap-4 text-base font-semibold">
                  <dt>Total</dt>
                  <dd><AnimatedINR value={q.total} /></dd>
                </div>
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 border-t-0 bg-transparent p-4">
        <Button
          className="h-12 w-full rounded-full text-base font-semibold active:scale-[0.98]"
          onClick={() => (ready ? navigate(bookHref(villa, draft.range, draft.guests)) : setDraft({ pickerOpen: true }))}
        >
          {ready ? "Reserve" : "Check availability"}
          <ArrowRight data-icon="inline-end" aria-hidden />
        </Button>
        <ul className="flex w-full flex-col gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><Coffee aria-hidden /> Breakfast included every morning</li>
          <li className="flex items-center gap-2"><ShieldCheck aria-hidden /> Free cancellation up to 14 days before arrival</li>
        </ul>
      </CardFooter>
    </Card>
  )
}

/** Mobile: fixed bar with price and Reserve. Dates can be picked on the booking page. */
export function MobileReserveBar({ villa, draft, hidden }: { villa: Villa; draft: StayDraft; hidden: boolean }) {
  const reduce = useReducedMotion()
  const q = quote({ villa, nights: nightsIn(draft.range), guests: draft.guests })
  return (
    <motion.div
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      initial={reduce ? { opacity: 0 } : { transform: "translateY(100%)" }}
      animate={reduce ? { opacity: hidden ? 0 : 1 } : { transform: hidden ? "translateY(110%)" : "translateY(0%)" }}
      transition={{ duration: 0.8, delay: hidden ? 0 : 0.6, ease: FLUID }}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 px-4 pt-4 pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <span className="text-lg font-semibold tabular-nums">
            {q.nights > 0 ? <AnimatedINR value={q.total} /> : formatINR(villa.pricePerNight)}
            <span className="text-sm font-normal text-muted-foreground">{q.nights > 0 ? " total" : " / night"}</span>
          </span>
          <span className="truncate text-xs text-muted-foreground">
            {draft.range?.from && draft.range?.to
              ? `${fmtDay(draft.range.from)} to ${fmtDay(draft.range.to)}`
              : "Breakfast included"}
          </span>
        </div>
        <Button asChild className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
          <Link to={bookHref(villa, draft.range, draft.guests)}>Reserve</Link>
        </Button>
      </div>
    </motion.div>
  )
}
