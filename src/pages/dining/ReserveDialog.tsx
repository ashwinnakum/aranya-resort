import { useState, type FormEvent, type ReactNode } from "react"
import { addDays, format, startOfToday } from "date-fns"
import { CalendarBlank, X } from "@phosphor-icons/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { useLenisLock } from "@/pages/experiences/use-lenis-lock"

const TODAY = startOfToday()
const LAST_DAY = addDays(TODAY, 90)
const SLOTS = ["7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm", "9:30 pm", "10:00 pm", "10:30 pm"]
const GUESTS = Array.from({ length: 8 }, (_, i) => String(i + 1))
const VENUES = ["Ridge Terrace", "The Hearth", "Poolside"]

type Errors = Partial<Record<"name" | "date" | "time" | "guests", string>>

/** Table reservation form in a dialog. Frontend only: validates and confirms with a toast. */
export function ReserveDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [date, setDate] = useState<Date | undefined>()
  const [dateOpen, setDateOpen] = useState(false)
  const [time, setTime] = useState("")
  const [guests, setGuests] = useState("2")
  const [venue, setVenue] = useState(VENUES[1])
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)
  useLenisLock(open)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Please tell us the name for the table."
    if (!date) e.date = "Choose a date for your table."
    if (!time) e.time = "Pick a time between 7:00 and 10:30 pm."
    if (!guests) e.guests = "How many guests are coming?"
    return e
  }

  const reset = () => {
    setName("")
    setDate(undefined)
    setTime("")
    setGuests("2")
    setVenue(VENUES[1])
    setErrors({})
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0 || !date) return
    setPending(true)
    window.setTimeout(() => {
      setPending(false)
      setOpen(false)
      toast.success(`Table for ${guests} at ${venue}`, {
        description: `${format(date, "EEEE, d MMMM")} at ${time}. We have sent the details to the front desk, ${name.trim().split(" ")[0]}.`,
      })
      reset()
    }, 900)
  }

  const clear = (k: keyof Errors) => errors[k] && setErrors((prev) => ({ ...prev, [k]: undefined }))

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[92svh] gap-8 overflow-y-auto rounded-3xl p-6 sm:max-w-lg md:p-8" data-lenis-prevent>
        <DialogHeader className="gap-2 pr-12">
          <DialogTitle className="text-2xl font-semibold tracking-tight">Reserve a table</DialogTitle>
          <DialogDescription className="text-base">
            Dinner is served from 7:00 pm. Guests from outside the resort are welcome on weekdays.
          </DialogDescription>
        </DialogHeader>
        <DialogClose asChild>
          <Button variant="secondary" size="icon-lg" className="absolute top-4 right-4 rounded-full" aria-label="Close">
            <X weight="bold" />
          </Button>
        </DialogClose>

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
          <FieldGroup className="gap-6">
            <Field data-invalid={!!errors.name || undefined}>
              <FieldLabel htmlFor="res-name">Name</FieldLabel>
              <Input
                id="res-name"
                autoComplete="name"
                placeholder="Who should we ask for?"
                value={name}
                aria-invalid={!!errors.name}
                onChange={(e) => {
                  setName(e.target.value)
                  clear("name")
                }}
                className="h-12 rounded-xl text-base"
              />
              <FieldError>{errors.name}</FieldError>
            </Field>

            <Field>
              <FieldLabel id="res-venue-label">Where</FieldLabel>
              <ToggleGroup
                type="single"
                variant="outline"
                aria-labelledby="res-venue-label"
                value={venue}
                onValueChange={(v) => v && setVenue(v)}
                spacing={2}
                className="w-full flex-wrap"
              >
                {VENUES.map((v) => (
                  <ToggleGroupItem
                    key={v}
                    value={v}
                    className="h-10 flex-auto rounded-full! px-4 font-semibold data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {v}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field data-invalid={!!errors.date || undefined}>
                <FieldLabel htmlFor="res-date">Date</FieldLabel>
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      id="res-date"
                      type="button"
                      variant="outline"
                      aria-invalid={!!errors.date}
                      className={cn("h-12 justify-start rounded-xl px-4 text-base font-normal", !date && "text-muted-foreground")}
                    >
                      <CalendarBlank data-icon="inline-start" />
                      {date ? format(date, "EEE, d MMM yyyy") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-2" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(d) => {
                        setDate(d)
                        setDateOpen(false)
                        clear("date")
                      }}
                      disabled={{ before: TODAY, after: LAST_DAY }}
                      startMonth={TODAY}
                      endMonth={LAST_DAY}
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
                <FieldError>{errors.date}</FieldError>
              </Field>

              <Field data-invalid={!!errors.time || undefined}>
                <FieldLabel htmlFor="res-time">Time</FieldLabel>
                <Select
                  value={time}
                  onValueChange={(v) => {
                    setTime(v)
                    clear("time")
                  }}
                >
                  <SelectTrigger id="res-time" aria-invalid={!!errors.time} className="h-12! w-full rounded-xl px-4 text-base">
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {SLOTS.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldError>{errors.time}</FieldError>
              </Field>
            </div>

            <Field data-invalid={!!errors.guests || undefined}>
              <FieldLabel htmlFor="res-guests">Guests</FieldLabel>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger id="res-guests" className="h-12! w-full rounded-xl px-4 text-base">
                  <SelectValue placeholder="Number of guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {GUESTS.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g === "1" ? "1 guest" : `${g} guests`}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError>{errors.guests}</FieldError>
            </Field>
          </FieldGroup>

          <Button type="submit" size="lg" disabled={pending} className="h-12 rounded-full text-base font-semibold">
            {pending && <Spinner data-icon="inline-start" />}
            {pending ? "Reserving" : "Reserve table"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
