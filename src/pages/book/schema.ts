import { z } from "zod"

/** Indian mobile: optional +91, then 10 digits starting 6 to 9 (one space allowed after the fifth digit). */
const PHONE = /^(?:\+91[\s-]?)?[6-9]\d{4}\s?\d{5}$/

export const guestSchema = z.object({
  name: z
    .string()
    .min(2, "Enter your full name, at least 2 characters.")
    .max(60, "Keep your name under 60 characters."),
  email: z.email("Enter an email like name@example.com."),
  phone: z.string().regex(PHONE, "Enter a 10 digit Indian mobile number, for example 98221 46073."),
  requests: z.string().max(400, "Keep special requests under 400 characters."),
})

export type GuestValues = z.infer<typeof guestSchema>
