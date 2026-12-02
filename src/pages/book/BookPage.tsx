import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { startOfDay } from "date-fns"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { DateRange } from "react-day-picker"
import { toast } from "sonner"
import { ArrowLeft, ArrowRight, Lock, SignIn } from "@phosphor-icons/react"
import { SplitHeading, Reveal } from "@/components/motion/primitives"
import { useSmoothScrollTo } from "@/components/motion/SmoothScroll"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useApp, type Booking } from "@/state/AppState"
import { FLUID } from "@/pages/stays/shared"
import { findVilla, nightsIn, quote, readBookingParams, toParam } from "./pricing"
import { guestSchema, type GuestValues } from "./schema"
import { StepIndicator, STEPS } from "./StepIndicator"
import { StepAddOns, StepGuest, StepReview, StepStay, type StayErrors } from "./Steps"
import { MobileSummary, SummaryCard } from "./SummaryCard"
import { SuccessScreen } from "./SuccessScreen"

const NEXT_LABEL = ["Continue to guest details", "Continue to extras", "Review booking"]

export default function BookPage() {
  const { user, addBooking } = useApp()
  const reduce = useReducedMotion()
  const scrollTo = useSmoothScrollTo()
  const flowRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const [params] = useSearchParams()
  const [today] = useState(() => startOfDay(new Date()))
  const [initial] = useState(() => readBookingParams(params, today))

  const [villaSlug, setVillaSlug] = useState(initial.villaSlug)
  const [range, setRange] = useState<DateRange | undefined>(initial.range)
  const [guests, setGuests] = useState(initial.guests)
  const [addOns, setAddOns] = useState<string[]>([])
  const [[step, dir], setStepState] = useState<[number, number]>([0, 1])
  const [stayErrors, setStayErrors] = useState<StayErrors>({})
  const [terms, setTerms] = useState(false)
  const [termsError, setTermsError] = useState<string>()
  const [pending, setPending] = useState(false)
  const [booking, setBooking] = useState<Booking | null>(null)

  const form = useForm<GuestValues>({
    resolver: zodResolver(guestSchema),
    mode: "onTouched",
    defaultValues: { name: user?.name ?? "", email: user?.email ?? "", phone: user?.phone ?? "", requests: "" },
  })

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const villa = findVilla(villaSlug)
  const nights = nightsIn(range)
  const q = quote({ villa, nights, guests, addOnIds: addOns })

  const scrollToFlow = () => {
    const el = flowRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 128
    if (window.scrollY > top) scrollTo(top)
  }

  const goTo = (next: number) => {
    if (pending) return
    setStepState(([cur]) => [next, next > cur ? 1 : -1])
    scrollToFlow()
  }

  const validateStay = () => {
    const errs: StayErrors = {}
    if (!villa) errs.villa = "Choose a villa to continue."
    if (!range?.from || !range?.to) errs.dates = "Choose a check in and a check out date."
    else if (nights < 1) errs.dates = "Your stay needs at least one night."
    setStayErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = async () => {
    if (step === 0 && !validateStay()) return
    if (step === 1 && !(await form.trigger(undefined, { shouldFocus: true }))) return
    goTo(step + 1)
  }

  const confirm = () => {
    if (pending || !villa || !range?.from || !range?.to) return
    if (!terms) {
      setTermsError("Please accept the booking terms to confirm.")
      return
    }
    setPending(true)
    const v = form.getValues()
    timer.current = window.setTimeout(() => {
      const b = addBooking({
        villaSlug: villa.slug,
        checkIn: toParam(range.from!),
        checkOut: toParam(range.to!),
        guests,
        nights,
        total: q.total,
        addOns: q.addOns.map((l) => l.addOn.label),
        guestName: v.name,
        email: v.email,
        phone: v.phone,
        requests: v.requests || undefined,
      })
      setBooking(b)
      setPending(false)
      toast.success("Booking confirmed", { description: `Reference ${b.id}. See you at ${villa.name}.` })
      scrollTo(0)
    }, 1200)
  }

  const onVilla = (slug: string) => {
    setVillaSlug(slug)
    const v = findVilla(slug)
    if (v) setGuests((g) => Math.min(g, v.guests))
    setStayErrors((e) => ({ ...e, villa: undefined }))
  }
  const onRange = (r: DateRange | undefined) => {
    setRange(r)
    setStayErrors((e) => ({ ...e, dates: undefined }))
  }

  const slide = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * 64}px)`, filter: "blur(8px)" }),
    center: { opacity: 1, transform: "translateX(0px)", filter: "blur(0px)" },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * -64}px)`, filter: "blur(8px)" }),
  }

  if (booking && villa) {
    return (
      <section className="mx-auto min-h-svh max-w-7xl px-4 pt-32 pb-24 sm:px-6">
        <SuccessScreen booking={booking} villa={villa} />
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6" aria-labelledby="book-title">
      <div className="flex flex-col gap-4">
        <Reveal y={24}>
          <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Reserve</p>
        </Reveal>
        <div id="book-title">
          <SplitHeading as="h1" trigger="load" delay={0.5} className="max-w-[680px] text-4xl font-semibold tracking-tight md:text-6xl">Reserve your stay at Aranya</SplitHeading>
        </div>
        {!user && (
          <Reveal y={16} delay={0.8}>
            <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Lock aria-hidden /> Booking as a guest.
              <Link
                to="/login"
                className="inline-flex items-center gap-1 font-semibold text-foreground underline-offset-4 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-clay hover:underline focus-visible:underline focus-visible:outline-none"
              >
                <SignIn aria-hidden /> Sign in to save this booking to your account
              </Link>
            </p>
          </Reveal>
        )}
      </div>

      <div ref={flowRef} className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-12 lg:col-span-8">
          <Reveal y={24} delay={0.6}>
            <StepIndicator step={step} onJump={goTo} />
          </Reveal>
          <MobileSummary villa={villa} range={range} guests={guests} q={q} />

          <div className="relative">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={step}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: FLUID }}
              >
                {step === 0 && (
                  <StepStay
                    villaSlug={villaSlug}
                    onVilla={onVilla}
                    range={range}
                    onRange={onRange}
                    guests={guests}
                    onGuests={setGuests}
                    today={today}
                    errors={stayErrors}
                    nights={nights}
                  />
                )}
                {step === 1 && <StepGuest form={form} onSubmit={next} />}
                {step === 2 && (
                  <StepAddOns
                    selected={addOns}
                    onToggle={(id, on) => setAddOns((a) => (on ? [...a, id] : a.filter((x) => x !== id)))}
                    guests={guests}
                    nights={nights}
                    addOnsTotal={q.addOnsTotal}
                  />
                )}
                {step === 3 && villa && range && (
                  <StepReview
                    villa={villa}
                    range={range}
                    guests={guests}
                    values={form.getValues()}
                    q={q}
                    onEdit={goTo}
                    terms={terms}
                    onTerms={(v) => {
                      setTerms(v)
                      if (v) setTermsError(undefined)
                    }}
                    termsError={termsError}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col-reverse gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            {step > 0 ? (
              <Button variant="ghost" className="h-12 rounded-full px-6 text-base font-semibold" onClick={() => goTo(step - 1)} disabled={pending}>
                <ArrowLeft data-icon="inline-start" aria-hidden />
                Back
              </Button>
            ) : (
              <Button asChild variant="ghost" className="h-12 rounded-full px-6 text-base font-semibold">
                <Link to="/stays">
                  <ArrowLeft data-icon="inline-start" aria-hidden />
                  Back to stays
                </Link>
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]" onClick={next}>
                {NEXT_LABEL[step]}
                <ArrowRight data-icon="inline-end" aria-hidden />
              </Button>
            ) : (
              <Button className="h-12 min-w-56 rounded-full px-6 text-base font-semibold active:scale-[0.98]" onClick={confirm} disabled={pending} aria-busy={pending}>
                {pending ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Confirming your stay
                  </>
                ) : (
                  <>Confirm booking</>
                )}
              </Button>
            )}
          </div>
        </div>

        <aside className="hidden lg:col-span-4 lg:block" aria-label="Booking summary">
          <div className="sticky top-32">
            <Reveal delay={0.7}>
              <SummaryCard villa={villa} range={range} guests={guests} q={q} />
            </Reveal>
          </div>
        </aside>
      </div>
    </section>
  )
}
