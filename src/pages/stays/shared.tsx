import { useEffect, useSyncExternalStore } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import type { DateRange } from "react-day-picker"
import { CalendarBlank } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatINR } from "@/data/site"
import { cn } from "@/lib/utils"
import { fmtDay, plural } from "@/pages/book/pricing"

export const FLUID = [0.32, 0.72, 0, 1] as const

/** Money that glides to its new value instead of jumping (no React re-renders per frame). */
export function AnimatedINR({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion()
  const mv = useMotionValue(value)
  const text = useTransform(mv, (v) => formatINR(Math.round(v)))
  useEffect(() => {
    if (reduce) {
      mv.set(value)
      return
    }
    const c = animate(mv, value, { duration: 0.9, ease: FLUID })
    return () => c.stop()
  }, [value, reduce, mv])
  return (
    <motion.span className={cn("tabular-nums", className)}>
      {text}
    </motion.span>
  )
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener("change", cb)
      return () => m.removeEventListener("change", cb)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** Range calendar with past dates disabled and a one night minimum. */
export function StayCalendar({
  range,
  onChange,
  today,
  className,
}: {
  range?: DateRange
  onChange: (r: DateRange | undefined) => void
  today: Date
  className?: string
}) {
  const wide = useMediaQuery("(min-width: 768px)")
  return (
    <Calendar
      mode="range"
      min={1}
      numberOfMonths={wide ? 2 : 1}
      selected={range}
      onSelect={onChange}
      disabled={{ before: today }}
      startMonth={today}
      defaultMonth={range?.from ?? today}
      className={cn("[--cell-size:--spacing(10)]", className)}
    />
  )
}

/** Check in / check out trigger that opens the range calendar in a popover. */
export function DateRangeField({
  id,
  range,
  onChange,
  today,
  open,
  onOpenChange,
  invalid,
}: {
  id: string
  range?: DateRange
  onChange: (r: DateRange | undefined) => void
  today: Date
  open: boolean
  onOpenChange: (o: boolean) => void
  invalid?: boolean
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          aria-invalid={invalid || undefined}
          className="grid h-auto w-full grid-cols-2 gap-0 rounded-2xl p-0 text-left font-normal"
        >
          {(["Check in", "Check out"] as const).map((label, i) => {
            const d = i === 0 ? range?.from : range?.to
            return (
              <span key={label} className={cn("flex flex-col gap-1 px-4 py-3", i === 1 && "border-l")}>
                <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">{label}</span>
                <span className={cn("flex items-center gap-2 text-base", !d && "text-muted-foreground")}>
                  {i === 0 && <CalendarBlank aria-hidden />}
                  {d ? fmtDay(d) : "Add date"}
                </span>
              </span>
            )
          })}
        </Button>
      </PopoverTrigger>
      <PopoverContent data-lenis-prevent align="end" className="w-auto p-2">
        <StayCalendar
          range={range}
          today={today}
          onChange={(r) => {
            onChange(r)
            if (r?.from && r?.to) window.setTimeout(() => onOpenChange(false), 320)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export function GuestsSelect({
  id,
  value,
  max,
  onChange,
  disabled,
}: {
  id: string
  value: number
  max: number
  onChange: (n: number) => void
  disabled?: boolean
}) {
  return (
    <Select value={String(value)} onValueChange={(v) => onChange(Number(v))} disabled={disabled}>
      <SelectTrigger id={id} className="h-12 w-full rounded-2xl px-4 text-base">
        <SelectValue placeholder="Guests" />
      </SelectTrigger>
      <SelectContent data-lenis-prevent position="popper">
        <SelectGroup>
          {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
            <SelectItem key={n} value={String(n)}>
              {plural(n, "guest")}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

/** Descriptive alt text per photo (falls back to the villa name). */
const ALT: Record<string, string> = {
  "villa-cliff": "Glass walled villa on a cliff edge above a misty valley",
  "villa-forest": "Timber suite set among tall teak trees",
  "villa-pool": "Private infinity pool facing the valley at dusk",
  "villa-suite": "Loft bedroom under a glass roof with rain on the panes",
  "pool-view": "Infinity pool merging with green hills",
  "sunrise-lake": "Sunrise over a still lake in the valley",
  breakfast: "Breakfast tray with fruit and coffee on the deck",
  "forest-trail": "Mossy forest trail lit by morning sun",
  hammock: "Hammock strung between trees on a quiet balcony",
  "spa-orchid": "Spa table set with orchids and warm towels",
  "pool-deck": "Wooden pool deck with day beds",
  thali: "Konkan thali with seven small bowls",
  "couple-sunset": "Two guests watching the sunset from the ridge",
  "misty-peaks": "Mist drifting over the peaks of the Western Ghats",
  waterfall: "Seasonal waterfall pouring down a green cliff",
  "breakfast-plate": "Plated breakfast with fresh fruit",
}
export const altFor = (src: string, fallback: string) => ALT[src.split("/").pop()?.replace(".webp", "") ?? ""] ?? fallback
