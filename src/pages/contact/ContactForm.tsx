import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { format, startOfToday } from "date-fns"
import type { DateRange } from "react-day-picker"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { CalendarBlank, PaperPlaneTilt, X } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const FLUID = [0.32, 0.72, 0, 1] as const
const INPUT = "h-12 rounded-xl bg-card px-4 text-base md:text-base"
const MAX = 1000
const MIN = 20

const TOPICS = ["Booking", "Events and weddings", "Corporate retreat", "Press", "Other"] as const

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name, at least 2 letters.").max(60, "Keep your name under 60 characters."),
  email: z.string().trim().min(1, "Enter your email so we can reply.").email("Enter an email like name@example.com."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s]{10,15}$/, "Enter a 10 digit mobile number, with or without +91.")
    .or(z.literal("")),
  topic: z.string().min(1, "Choose what your message is about."),
  dates: z.custom<DateRange>().optional(),
  message: z
    .string()
    .trim()
    .min(MIN, `Tell us a little more, at least ${MIN} characters.`)
    .max(MAX, `Keep your message under ${MAX} characters.`),
})
type Values = z.infer<typeof schema>

const rangeLabel = (r?: DateRange) => {
  if (!r?.from) return null
  if (!r.to) return format(r.from, "d MMM yyyy")
  return `${format(r.from, "d MMM")} to ${format(r.to, "d MMM yyyy")}`
}

/** Check mark whose circle and tick draw themselves in. */
function DrawnCheck() {
  const reduce = useReducedMotion()
  const draw = (delay: number) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.9, delay, ease: FLUID }, opacity: { duration: 0.2, delay } },
  })
  return (
    <svg viewBox="0 0 56 56" className="size-16 text-primary" aria-hidden fill="none">
      <motion.circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="2" {...draw(0.1)} />
      <motion.path d="M17 29 L25 37 L40 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...draw(0.6)} />
    </svg>
  )
}

export function ContactForm() {
  const reduce = useReducedMotion()
  const [sent, setSent] = useState<string | null>(null)
  const [dateOpen, setDateOpen] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", topic: "", dates: undefined, message: "" },
  })
  const message = useWatch({ control, name: "message" })
  const count = message.trim().length

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 1000))
    setSent(v.name.split(" ")[0])
  }

  const swap = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" },
    animate: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
    exit: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-16px)", filter: "blur(8px)" },
    transition: { duration: 0.7, ease: FLUID },
  }

  return (
    <div className="rounded-3xl border bg-card/60 p-6 sm:p-8 md:p-12">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" {...swap} role="status" className="flex min-h-[480px] flex-col items-start justify-center gap-6">
            <DrawnCheck />
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Message received, {sent}</h2>
              <p className="max-w-[480px] text-lg text-muted-foreground">
                Thanks, Aditi's team will reply within 4 working hours. Messages after 10 pm are answered by 10 am the
                next morning.
              </p>
            </div>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full px-6"
              onClick={() => {
                reset()
                setSent(null)
              }}
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" {...swap} noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
            <header className="flex flex-col gap-2">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Write to us</h2>
              <p className="text-muted-foreground">Fields marked optional can be left empty.</p>
            </header>
            <FieldGroup>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field data-invalid={!!errors.name || undefined}>
                  <FieldLabel htmlFor="c-name">Your name</FieldLabel>
                  <Input id="c-name" autoComplete="name" placeholder="Priya Shah" className={INPUT} aria-invalid={!!errors.name} {...register("name")} />
                  <FieldError errors={[errors.name]} />
                </Field>
                <Field data-invalid={!!errors.email || undefined}>
                  <FieldLabel htmlFor="c-email">Email</FieldLabel>
                  <Input id="c-email" type="email" autoComplete="email" placeholder="name@example.com" className={INPUT} aria-invalid={!!errors.email} {...register("email")} />
                  <FieldError errors={[errors.email]} />
                </Field>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field data-invalid={!!errors.phone || undefined}>
                  <FieldLabel htmlFor="c-phone">
                    Phone <span className="font-normal text-muted-foreground">(optional)</span>
                  </FieldLabel>
                  <Input id="c-phone" type="tel" autoComplete="tel" placeholder="+91 98221 46073" className={INPUT} aria-invalid={!!errors.phone} {...register("phone")} />
                  <FieldError errors={[errors.phone]} />
                </Field>
                <Controller
                  control={control}
                  name="topic"
                  render={({ field }) => (
                    <Field data-invalid={!!errors.topic || undefined}>
                      <FieldLabel htmlFor="c-topic">Topic</FieldLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          id="c-topic"
                          ref={field.ref}
                          onBlur={field.onBlur}
                          aria-invalid={!!errors.topic}
                          className="h-12! w-full rounded-xl bg-card px-4 text-base"
                        >
                          <SelectValue placeholder="Choose a topic" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectGroup>
                            {TOPICS.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FieldError errors={[errors.topic]} />
                    </Field>
                  )}
                />
              </div>

              <Controller
                control={control}
                name="dates"
                render={({ field }) => (
                  <Field>
                    <FieldLabel htmlFor="c-dates">
                      Preferred dates <span className="font-normal text-muted-foreground">(optional)</span>
                    </FieldLabel>
                    <div className="flex gap-2">
                      <Popover open={dateOpen} onOpenChange={setDateOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            id="c-dates"
                            type="button"
                            variant="outline"
                            className={cn(
                              "h-12 flex-1 justify-start rounded-xl bg-card px-4 text-base font-normal",
                              !field.value?.from && "text-muted-foreground"
                            )}
                          >
                            <CalendarBlank data-icon="inline-start" />
                            {rangeLabel(field.value) ?? "Pick arrival and departure"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="range"
                            numberOfMonths={1}
                            selected={field.value}
                            onSelect={(r) => {
                              field.onChange(r)
                              if (r?.from && r.to && r.from.getTime() !== r.to.getTime()) setDateOpen(false)
                            }}
                            disabled={{ before: startOfToday() }}
                          />
                        </PopoverContent>
                      </Popover>
                      {field.value?.from && (
                        <Button
                          type="button"
                          variant="ghost"
                          className="size-12 rounded-xl"
                          aria-label="Clear dates"
                          onClick={() => field.onChange(undefined)}
                        >
                          <X />
                        </Button>
                      )}
                    </div>
                  </Field>
                )}
              />

              <Field data-invalid={!!errors.message || undefined}>
                <div className="flex items-baseline justify-between gap-4">
                  <FieldLabel htmlFor="c-message">Message</FieldLabel>
                  <span
                    id="c-count"
                    className={cn(
                      "text-xs tabular-nums transition-colors duration-300",
                      count > MAX ? "font-semibold text-destructive" : count >= MIN ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {count} / {MAX}
                  </span>
                </div>
                <Textarea
                  id="c-message"
                  rows={6}
                  placeholder="Tell us about your plans, how many of you are coming and anything we should prepare."
                  className="min-h-40 resize-y rounded-xl bg-card px-4 py-3 text-base md:text-base"
                  aria-invalid={!!errors.message}
                  aria-describedby="c-count"
                  {...register("message")}
                />
                {errors.message ? (
                  <FieldError errors={[errors.message]} />
                ) : (
                  <FieldDescription>
                    {count > 0 && count < MIN ? `${MIN - count} more characters to go.` : "Between 20 and 1000 characters."}
                  </FieldDescription>
                )}
              </Field>

              <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">We reply between 7 am and 10 pm, every day.</p>
                <Button type="submit" size="lg" className="h-12 rounded-full px-8 text-base font-semibold" disabled={isSubmitting}>
                  {isSubmitting ? <Spinner data-icon="inline-start" /> : <PaperPlaneTilt data-icon="inline-start" weight="bold" />}
                  {isSubmitting ? "Sending" : "Send message"}
                </Button>
              </div>
            </FieldGroup>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
