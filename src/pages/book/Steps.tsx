import { Link } from "react-router"
import { Controller, type UseFormReturn } from "react-hook-form"
import type { DateRange } from "react-day-picker"
import { AirplaneTilt, Clock, FlowerLotus, ForkKnife, PencilSimple, Star, type Icon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { formatINR, VILLAS, type Villa } from "@/data/site"
import { cn } from "@/lib/utils"
import { altFor, AnimatedINR, GuestsSelect, StayCalendar } from "@/pages/stays/shared"
import { ADD_ONS, addOnCost, fmtDay, plural, UNIT_LABEL, type Quote } from "./pricing"
import type { GuestValues } from "./schema"
import { PriceLines } from "./SummaryCard"

export interface StayErrors {
  villa?: string
  dates?: string
}

function StepHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      <p className="text-base text-muted-foreground">{text}</p>
    </div>
  )
}

/* Step 1: villa, dates, guests */
export function StepStay({
  villaSlug,
  onVilla,
  range,
  onRange,
  guests,
  onGuests,
  today,
  errors,
  nights,
}: {
  villaSlug?: string
  onVilla: (slug: string) => void
  range?: DateRange
  onRange: (r: DateRange | undefined) => void
  guests: number
  onGuests: (n: number) => void
  today: Date
  errors: StayErrors
  nights: number
}) {
  const villa = VILLAS.find((v) => v.slug === villaSlug)
  return (
    <div className="flex flex-col gap-12">
      <StepHeading title="Choose your stay" text="Pick a villa and your dates. You can change anything before you confirm." />
      <FieldSet data-invalid={!!errors.villa || undefined}>
        <FieldLegend className="text-lg font-semibold">Villa</FieldLegend>
        <RadioGroup value={villaSlug ?? ""} onValueChange={onVilla} className="grid gap-4 sm:grid-cols-2" aria-invalid={!!errors.villa || undefined}>
          {VILLAS.map((v) => (
            <FieldLabel
              key={v.slug}
              htmlFor={`villa-${v.slug}`}
              className="group/villa overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 has-data-checked:border-primary has-data-checked:ring-3 has-data-checked:ring-primary/15"
            >
              <span className="block aspect-[16/9] w-full overflow-hidden">
                <img
                  src={v.image}
                  alt={altFor(v.image, v.name)}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/villa:scale-105"
                />
              </span>
              <Field orientation="horizontal" className="p-4!">
                <FieldContent>
                  <FieldTitle className="text-base font-semibold">{v.name}</FieldTitle>
                  <FieldDescription>
                    {formatINR(v.pricePerNight)} / night · up to {v.guests} guests
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem value={v.slug} id={`villa-${v.slug}`} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
        {errors.villa && <FieldError>{errors.villa}</FieldError>}
      </FieldSet>

      <FieldGroup>
        <Field data-invalid={!!errors.dates || undefined}>
          <FieldLabel className="text-lg font-semibold">Dates</FieldLabel>
          <div
            className={cn("w-full overflow-x-auto rounded-2xl border bg-card p-2", errors.dates && "border-destructive")}
            aria-invalid={!!errors.dates || undefined}
          >
            <StayCalendar range={range} onChange={onRange} today={today} className="mx-auto bg-transparent" />
          </div>
          <FieldDescription aria-live="polite">
            {range?.from && range?.to
              ? `${fmtDay(range.from)} to ${fmtDay(range.to)}, ${plural(nights, "night")}`
              : range?.from
                ? `Check in ${fmtDay(range.from)}. Now pick your check out date.`
                : "Pick your check in date, then your check out date."}
          </FieldDescription>
          {errors.dates && <FieldError>{errors.dates}</FieldError>}
        </Field>

        <Field className="sm:max-w-xs">
          <FieldLabel htmlFor="book-guests" className="text-lg font-semibold">Guests</FieldLabel>
          <GuestsSelect id="book-guests" value={guests} max={villa?.guests ?? 5} onChange={onGuests} />
          {villa && <FieldDescription>{villa.name} sleeps up to {villa.guests}.</FieldDescription>}
        </Field>
      </FieldGroup>
    </div>
  )
}

/* Step 2: guest details (react-hook-form lives in BookPage so values survive Back) */
export function StepGuest({ form, onSubmit }: { form: UseFormReturn<GuestValues>; onSubmit: () => void }) {
  const requests = form.watch("requests") ?? ""
  return (
    <form
      id="guest-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
      className="flex flex-col gap-12"
    >
      <StepHeading title="Guest details" text="We use these to confirm your booking and plan your arrival." />
      <FieldGroup className="gap-6">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="guest-name">Full name</FieldLabel>
              <Input {...field} id="guest-name" autoComplete="name" aria-invalid={fieldState.invalid} placeholder="Nandini Rao" className="h-12 rounded-xl px-4 text-base" />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="guest-email">Email</FieldLabel>
                <Input {...field} id="guest-email" type="email" autoComplete="email" inputMode="email" aria-invalid={fieldState.invalid} placeholder="nandini@example.in" className="h-12 rounded-xl px-4 text-base" />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="guest-phone">Mobile number</FieldLabel>
                <Input {...field} id="guest-phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={fieldState.invalid} placeholder="+91 98221 46073" className="h-12 rounded-xl px-4 text-base" />
                {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : <FieldDescription>We only call about your stay.</FieldDescription>}
              </Field>
            )}
          />
        </div>
        <Controller
          name="requests"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="guest-requests">Special requests (optional)</FieldLabel>
              <Textarea {...field} id="guest-requests" rows={4} aria-invalid={fieldState.invalid} placeholder="Celebrating an anniversary, travelling with a toddler, food allergies…" className="rounded-xl px-4 py-3 text-base" />
              <div className="flex justify-between gap-4">
                {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : <FieldDescription>Our hosts read every note.</FieldDescription>}
                <span className={cn("text-sm tabular-nums text-muted-foreground", requests.length > 400 && "text-destructive")}>{requests.length} / 400</span>
              </div>
            </Field>
          )}
        />
      </FieldGroup>
      <button type="submit" hidden aria-hidden tabIndex={-1} />
    </form>
  )
}

const ADD_ON_ICONS: Record<string, Icon> = {
  airport: AirplaneTilt,
  "full-board": ForkKnife,
  spa: FlowerLotus,
  stargazing: Star,
  "late-checkout": Clock,
}

/* Step 3: add-ons */
export function StepAddOns({
  selected,
  onToggle,
  guests,
  nights,
  addOnsTotal,
}: {
  selected: string[]
  onToggle: (id: string, on: boolean) => void
  guests: number
  nights: number
  addOnsTotal: number
}) {
  return (
    <div className="flex flex-col gap-12">
      <StepHeading title="Make it yours" text="Optional extras, priced for your group and dates. Skip this step if you like." />
      <FieldSet>
        <FieldLegend className="sr-only">Extras</FieldLegend>
        <FieldGroup data-slot="checkbox-group" className="grid gap-4 sm:grid-cols-2">
          {ADD_ONS.map((a) => {
            const I = ADD_ON_ICONS[a.id] ?? Star
            const on = selected.includes(a.id)
            return (
              <FieldLabel
                key={a.id}
                htmlFor={`addon-${a.id}`}
                className="rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.99] has-data-checked:ring-3 has-data-checked:ring-primary/15"
              >
                <Field orientation="horizontal" className="items-start gap-4 p-4!">
                  <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]", on ? "bg-primary text-primary-foreground" : "bg-secondary text-primary")}>
                    <I className="size-6" aria-hidden />
                  </span>
                  <FieldContent className="gap-2">
                    <FieldTitle className="text-base font-semibold">{a.label}</FieldTitle>
                    <FieldDescription>{a.description}</FieldDescription>
                    <span className="text-sm">
                      <span className="font-semibold tabular-nums">{formatINR(a.price)}</span>{" "}
                      <span className="text-muted-foreground">{UNIT_LABEL[a.unit]}</span>
                      {a.unit !== "flat" && (
                        <span className="text-muted-foreground"> · {formatINR(addOnCost(a, guests, nights))} for your stay</span>
                      )}
                    </span>
                  </FieldContent>
                  <Checkbox id={`addon-${a.id}`} checked={on} onCheckedChange={(c) => onToggle(a.id, c === true)} />
                </Field>
              </FieldLabel>
            )
          })}
        </FieldGroup>
      </FieldSet>
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-secondary px-6 py-4">
        <span className="text-base font-semibold">{plural(selected.length, "extra")} selected</span>
        <AnimatedINR value={addOnsTotal} className="text-xl font-semibold" />
      </div>
    </div>
  )
}

/* Step 4: review and confirm */
export function StepReview({
  villa,
  range,
  guests,
  values,
  q,
  onEdit,
  terms,
  onTerms,
  termsError,
}: {
  villa: Villa
  range: DateRange
  guests: number
  values: GuestValues
  q: Quote
  onEdit: (step: number) => void
  terms: boolean
  onTerms: (v: boolean) => void
  termsError?: string
}) {
  const block = (title: string, step: number, children: React.ReactNode) => (
    <section className="flex flex-col gap-4 rounded-2xl border bg-card p-6" aria-label={title}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button variant="ghost" size="sm" className="rounded-full font-semibold" onClick={() => onEdit(step)}>
          <PencilSimple data-icon="inline-start" aria-hidden />
          Edit<span className="sr-only"> {title.toLowerCase()}</span>
        </Button>
      </div>
      {children}
    </section>
  )

  return (
    <div className="flex flex-col gap-8">
      <StepHeading title="Review and confirm" text="Check the details below. Nothing is charged online, you pay at the resort." />
      <div className="grid gap-4 md:grid-cols-2">
        {block(
          "Stay",
          0,
          <div className="flex gap-4">
            <img src={villa.image} alt={altFor(villa.image, villa.name)} className="size-16 shrink-0 rounded-xl object-cover" />
            <p className="flex flex-col text-sm">
              <span className="text-base font-semibold">{villa.name}</span>
              <span className="text-muted-foreground">{range.from && range.to && `${fmtDay(range.from)} to ${fmtDay(range.to)}`}</span>
              <span className="text-muted-foreground">{plural(q.nights, "night")}, {plural(guests, "guest")}</span>
            </p>
          </div>
        )}
        {block(
          "Guest",
          1,
          <p className="flex min-w-0 flex-col text-sm">
            <span className="text-base font-semibold">{values.name}</span>
            <span className="truncate text-muted-foreground">{values.email}</span>
            <span className="text-muted-foreground">{values.phone}</span>
            {values.requests && <span className="mt-2 line-clamp-2 text-muted-foreground">“{values.requests}”</span>}
          </p>
        )}
      </div>
      {block(
        "Extras",
        2,
        q.addOns.length ? (
          <ul className="flex flex-wrap gap-2">
            {q.addOns.map(({ addOn }) => (
              <li key={addOn.id} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{addOn.label}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No extras. You can still add them at the resort.</p>
        )
      )}

      <section className="rounded-2xl border bg-card p-6" aria-label="Price breakdown">
        <h3 className="mb-4 text-lg font-semibold">Price breakdown</h3>
        <PriceLines villa={villa} q={q} />
        <p className="mt-4 text-xs text-muted-foreground">
          {formatINR(villa.pricePerNight)} × {plural(q.nights, "night")}. GST at 18% on room and extras.
        </p>
      </section>

      <Separator />

      <Field orientation="horizontal" data-invalid={!!termsError || undefined}>
        <Checkbox id="terms" checked={terms} onCheckedChange={(c) => onTerms(c === true)} aria-invalid={!!termsError || undefined} aria-describedby="terms-links" />
        <FieldContent>
          <FieldLabel htmlFor="terms" className="text-base font-normal">
            I agree to the booking terms and the cancellation policy
          </FieldLabel>
          <FieldDescription id="terms-links">
            Read the <Link to="/policies/terms">booking terms</Link> and the <Link to="/policies/cancellation">cancellation policy</Link>. Free cancellation up to 14 days before arrival.
          </FieldDescription>
          {termsError && <FieldError>{termsError}</FieldError>}
        </FieldContent>
      </Field>
    </div>
  )
}
