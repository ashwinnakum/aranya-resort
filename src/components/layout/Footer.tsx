import { useRef, useState } from "react"
import { Link } from "react-router"
import { motion, useInView, useReducedMotion } from "motion/react"
import { InstagramLogo, YoutubeLogo, ArrowUpRight, Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { NAV_LINKS, SITE } from "@/data/site"
import { LogoMark } from "./Logo"

const FLUID = [0.32, 0.72, 0, 1] as const
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  return (
    <form
      noValidate
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (!EMAIL_RE.test(email)) {
          setError("Enter a valid email address.")
          return
        }
        setError(null)
        setEmail("")
        toast.success("You are on the list", { description: "One letter each season. No spam." })
      }}
    >
      <Field data-invalid={!!error || undefined}>
        <FieldLabel htmlFor="newsletter">Seasonal letters from the ridge</FieldLabel>
        <div className="flex gap-2">
          <Input
            id="newsletter"
            type="email"
            placeholder="you@example.com"
            value={email}
            aria-invalid={!!error || undefined}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-full"
          />
          <Button type="submit" className="rounded-full font-semibold">
            Subscribe
          </Button>
        </div>
        {error && <FieldError>{error}</FieldError>}
      </Field>
    </form>
  )
}

export function Footer() {
  const wordRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wordRef, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()

  return (
    <footer className="night relative overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-24 pb-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <LogoMark className="size-10 text-clay" />
          <p className="max-w-sm text-2xl font-semibold tracking-tight">
            Twenty seven villas on a ridge above the clouds, two hours from Pune.
          </p>
          <Newsletter />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Explore</p>
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="w-fit text-sm transition-colors duration-500 hover:text-clay">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Plan</p>
            <Link to="/book" className="w-fit text-sm hover:text-clay">Book your stay</Link>
            <Link to="/account" className="w-fit text-sm hover:text-clay">My bookings</Link>
            <Link to="/policies/privacy" className="w-fit text-sm hover:text-clay">Privacy policy</Link>
            <Link to="/policies/terms" className="w-fit text-sm hover:text-clay">Terms of stay</Link>
            <Link to="/policies/cancellation" className="w-fit text-sm hover:text-clay">Cancellation policy</Link>
          </div>
        </nav>

        <address className="flex flex-col gap-3 text-sm not-italic md:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Reach us</p>
          <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-clay">
            <Phone aria-hidden /> {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-clay">
            <EnvelopeSimple aria-hidden /> {SITE.email}
          </a>
          <p className="flex gap-2 text-muted-foreground">
            <MapPin aria-hidden className="mt-0.5 shrink-0" /> {SITE.address}
          </p>
          <div className="mt-2 flex gap-2">
            <Button asChild variant="outline" size="icon" className="rounded-full" aria-label="Instagram (demo link)">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                <InstagramLogo />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon" className="rounded-full" aria-label="YouTube (demo link)">
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
                <YoutubeLogo />
              </a>
            </Button>
          </div>
        </address>
      </div>

      {/* Giant wordmark that rises from below the fold */}
      <div ref={wordRef} className="overflow-hidden px-4" aria-hidden>
        <motion.p
          className="text-center text-[22vw] leading-[0.8] font-semibold tracking-tighter text-foreground/10 select-none"
          initial={reduce ? false : { y: "60%" }}
          animate={inView ? { y: "18%" } : undefined}
          transition={{ duration: 1.6, ease: FLUID }}
        >
          ARANYA
        </motion.p>
      </div>

      <div className="relative border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Aranya Retreats. A fictional resort built as a frontend demo.</p>
          <Link to="/contact" className="flex items-center gap-1 hover:text-foreground">
            Plan a private event <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  )
}
