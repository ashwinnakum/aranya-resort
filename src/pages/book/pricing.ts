import { differenceInCalendarDays, format, isBefore, isValid, parse } from "date-fns"
import type { DateRange } from "react-day-picker"
import { VILLAS, type Villa } from "@/data/site"

/**
 * One pricing module for the villa card and the booking flow, so both
 * always show the same total. GST is 18% of room plus add-ons.
 */
export const GST_RATE = 0.18

export type AddOnUnit = "flat" | "guest" | "guestNight"

export interface AddOn {
  id: string
  label: string
  description: string
  price: number
  unit: AddOnUnit
}

export const ADD_ONS: AddOn[] = [
  { id: "airport", label: "Airport transfer", description: "A private car from Pune airport, with cold towels and the ghat road at golden hour.", price: 3850, unit: "flat" },
  { id: "full-board", label: "Full board", description: "Lunch and dinner from chef Meenal's kitchen, every day of your stay.", price: 2950, unit: "guestNight" },
  { id: "spa", label: "Sunset spa ritual", description: "Ninety minutes of warm basalt stones and kokum butter as the sky turns copper.", price: 6400, unit: "flat" },
  { id: "stargazing", label: "Stargazing session", description: "An evening at the telescope with our astronomer. Saturn on clear nights.", price: 2100, unit: "guest" },
  { id: "late-checkout", label: "Late checkout", description: "Keep your villa until 4:00 pm on the day you leave.", price: 2200, unit: "flat" },
]

export const UNIT_LABEL: Record<AddOnUnit, string> = {
  flat: "per stay",
  guest: "per guest",
  guestNight: "per guest per night",
}

export const addOnCost = (a: AddOn, guests: number, nights: number) =>
  a.unit === "flat" ? a.price : a.unit === "guest" ? a.price * guests : a.price * guests * nights

export const nightsIn = (range?: DateRange) =>
  range?.from && range?.to ? Math.max(0, differenceInCalendarDays(range.to, range.from)) : 0

export interface Quote {
  nights: number
  room: number
  addOns: { addOn: AddOn; cost: number }[]
  addOnsTotal: number
  subtotal: number
  gst: number
  total: number
}

export function quote({ villa, nights, guests, addOnIds = [] }: { villa?: Villa; nights: number; guests: number; addOnIds?: string[] }): Quote {
  const room = villa ? villa.pricePerNight * nights : 0
  const lines = ADD_ONS.filter((a) => addOnIds.includes(a.id)).map((addOn) => ({ addOn, cost: addOnCost(addOn, guests, nights) }))
  const addOnsTotal = lines.reduce((s, l) => s + l.cost, 0)
  const subtotal = room + addOnsTotal
  const gst = Math.round(subtotal * GST_RATE)
  return { nights, room, addOns: lines, addOnsTotal, subtotal, gst, total: subtotal + gst }
}

export const findVilla = (slug?: string | null) => VILLAS.find((v) => v.slug === slug)

/** "Fri 18 Dec" */
export const fmtDay = (d: Date) => format(d, "EEE d MMM")
export const toParam = (d: Date) => format(d, "yyyy-MM-dd")
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export function parseParamDate(s: string | null): Date | undefined {
  if (!s) return undefined
  const d = parse(s, "yyyy-MM-dd", new Date())
  return isValid(d) ? d : undefined
}

/** Reads /book?villa&from&to&guests and drops anything invalid or in the past. */
export function readBookingParams(params: URLSearchParams, today: Date) {
  const villa = findVilla(params.get("villa"))
  const from = parseParamDate(params.get("from"))
  const to = parseParamDate(params.get("to"))
  const datesOk = from && to && !isBefore(from, today) && differenceInCalendarDays(to, from) >= 1
  const max = villa?.guests ?? 5
  const g = Number.parseInt(params.get("guests") ?? "", 10)
  return {
    villaSlug: villa?.slug,
    range: datesOk ? { from, to } : undefined,
    guests: Number.isFinite(g) ? Math.min(Math.max(g, 1), max) : Math.min(2, max),
  }
}

export function bookHref(villa: Villa, range: DateRange | undefined, guests: number) {
  const p = new URLSearchParams({ villa: villa.slug })
  if (range?.from && range?.to) {
    p.set("from", toParam(range.from))
    p.set("to", toParam(range.to))
  }
  p.set("guests", String(guests))
  return `/book?${p.toString()}`
}
