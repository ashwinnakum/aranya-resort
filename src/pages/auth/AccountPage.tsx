import { useMemo, useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router"
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react"
import { differenceInHours, format, isValid, parseISO, setHours, startOfDay } from "date-fns"
import { toast } from "sonner"
import {
  ArrowRight,
  CalendarBlank,
  Moon,
  SignOut,
  Suitcase,
  UsersThree,
  XCircle,
} from "@phosphor-icons/react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Reveal } from "@/components/motion/primitives"
import { VILLAS, formatINR, img } from "@/data/site"
import { useApp, type Booking } from "@/state/AppState"
import { FLUID, initialsOf } from "./authShared"

const toDate = (s: string) => {
  const d = parseISO(s)
  return isValid(d) ? d : null
}
const fmt = (s: string, pattern = "d MMM yyyy") => {
  const d = toDate(s)
  return d ? format(d, pattern) : "Date to be confirmed"
}

/** Refund owed under our cancellation policy, given hours left until check in. */
function refundFor(b: Booking, now: Date) {
  const start = toDate(b.checkIn)
  if (!start) return { share: 1, label: "a full refund" }
  // The policy counts from 2 pm on arrival day, our check in time.
  const hours = differenceInHours(setHours(startOfDay(start), 14), now)
  if (hours >= 14 * 24) return { share: 1, label: "a full refund" }
  if (hours >= 72) return { share: 0.5, label: "a 50% refund" }
  return {
    share: 0,
    label: "no refund, as check in is less than 72 hours away",
  }
}

function greeting(now: Date) {
  const h = now.getHours()
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  return "Good evening"
}

function BookingCard({
  booking,
  past,
  now,
}: {
  booking: Booking
  past: boolean
  now: Date
}) {
  const { cancelBooking } = useApp()
  const villa = VILLAS.find((v) => v.slug === booking.villaSlug)
  const cancelled = booking.status === "cancelled"
  const refund = refundFor(booking, now)

  const status = cancelled
    ? { label: "Cancelled", variant: "destructive" as const }
    : past
      ? { label: "Completed", variant: "secondary" as const }
      : { label: "Confirmed", variant: "default" as const }

  return (
    <article className="group grid overflow-hidden rounded-2xl border bg-card transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-xl hover:shadow-black/5 sm:grid-cols-[240px_1fr]">
      <div className="relative h-48 overflow-hidden sm:h-full">
        <img
          src={villa?.image ?? img("hero")}
          alt={villa ? `${villa.name} at Aranya` : "Aranya villa"}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 data-[muted=true]:grayscale"
          data-muted={cancelled}
        />
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Ref {booking.id}
            </p>
            <h3 className="text-xl font-semibold tracking-tight">
              {villa?.name ?? "Villa"}
            </h3>
          </div>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
        <ul className="grid grid-cols-1 gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <li className="flex items-center gap-2">
            <CalendarBlank className="size-4 shrink-0" aria-hidden />
            <span>
              {fmt(booking.checkIn, "d MMM")} to {fmt(booking.checkOut)}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <Moon className="size-4 shrink-0" aria-hidden />
            {booking.nights} {booking.nights === 1 ? "night" : "nights"}
          </li>
          <li className="flex items-center gap-2">
            <UsersThree className="size-4 shrink-0" aria-hidden />
            {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
          </li>
          <li className="flex items-center gap-2">
            <Suitcase className="size-4 shrink-0" aria-hidden />
            Booked {fmt(booking.createdAt)}
          </li>
        </ul>
        <Separator />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <p className="flex flex-col">
            <span className="text-xs text-muted-foreground">
              Total incl. GST
            </span>
            <span className="text-lg font-semibold tabular-nums">
              {formatINR(booking.total)}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {villa && (
              <Button
                asChild
                variant="ghost"
                className="h-10 rounded-full px-4"
              >
                <Link to={`/stays/${villa.slug}`}>View villa</Link>
              </Button>
            )}
            {!past && !cancelled && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="h-10 rounded-full px-4">
                    Cancel booking
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive">
                      <XCircle />
                    </AlertDialogMedia>
                    <AlertDialogTitle>
                      Cancel your stay at {villa?.name ?? "Aranya"}?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      {fmt(booking.checkIn, "d MMM")} to {fmt(booking.checkOut)}
                      . Under our cancellation policy you will get{" "}
                      {refund.label}
                      {refund.share > 0 && (
                        <>
                          {" "}
                          of{" "}
                          {formatINR(Math.round(booking.total * refund.share))}
                        </>
                      )}
                      . This cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep booking</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() => {
                        cancelBooking(booking.id)
                        toast("Booking cancelled", {
                          description:
                            refund.share > 0
                              ? `${formatINR(Math.round(booking.total * refund.share))} will reach your card in 5 to 7 working days.`
                              : `Booking ${booking.id} is cancelled.`,
                        })
                      }}
                    >
                      Cancel booking
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function BookingList({
  title,
  items,
  past,
  now,
}: {
  title: string
  items: Booking[]
  past: boolean
  now: Date
}) {
  const reduce = useReducedMotion()
  if (items.length === 0) return null
  return (
    <section className="flex flex-col gap-4" aria-label={title}>
      <h2 className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {title} <span className="tabular-nums">({items.length})</span>
      </h2>
      <ul className="flex flex-col gap-4">
        <AnimatePresence initial={false}>
          {items.map((b, i) => (
            <motion.li
              key={b.id}
              layout={reduce ? false : "position"}
              initial={
                reduce ? false : { opacity: 0, y: 32 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                delay: Math.min(i, 5) * 0.06,
                ease: FLUID,
              }}
            >
              <BookingCard booking={b} past={past} now={now} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}

export default function AccountPage() {
  const { user, bookings, logout } = useApp()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [now] = useState(() => new Date())
  const [leaving, setLeaving] = useState(false)

  // Header links to /account#bookings; follow the hash when it changes.
  const tabFromHash = hash === "#profile" ? "profile" : "bookings"
  const [tab, setTab] = useState(tabFromHash)
  const [lastHash, setLastHash] = useState(hash)
  if (lastHash !== hash) {
    setLastHash(hash)
    setTab(tabFromHash)
  }

  // Bookings live in one shared store; show the ones made with this email.
  const { upcoming, past } = useMemo(() => {
    const mine = user
      ? bookings.filter(
          (b) => b.email.toLowerCase() === user.email.toLowerCase()
        )
      : []
    const end = (b: Booking) => toDate(b.checkOut)?.getTime() ?? Infinity
    const up = mine.filter(
      (b) => b.status === "confirmed" && end(b) >= now.getTime()
    )
    const rest = mine.filter((b) => !up.includes(b))
    up.sort(
      (a, b) =>
        (toDate(a.checkIn)?.getTime() ?? 0) -
        (toDate(b.checkIn)?.getTime() ?? 0)
    )
    return { upcoming: up, past: rest }
  }, [bookings, user, now])

  if (!user)
    return leaving ? null : <Navigate to="/login?redirect=/account" replace />

  const first = user.name.split(" ")[0]
  const nightsAhead = upcoming.reduce((n, b) => n + b.nights, 0)

  const signOut = () => {
    setLeaving(true)
    logout()
    toast("You are signed out", { description: "See you on the ridge soon." })
    navigate("/", { replace: true })
  }

  return (
    <>
      <section className="night bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-4 pt-32 pb-16 sm:px-6 md:pt-40">
          <Reveal y={32} delay={0.6}>
            <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-4 sm:gap-6">
                <Avatar className="size-16 sm:size-20">
                  <AvatarFallback className="bg-primary text-xl font-semibold text-primary-foreground sm:text-2xl">
                    {initialsOf(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-sm text-muted-foreground">
                    Member since {fmt(user.joinedAt, "MMMM yyyy")}
                  </p>
                  <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-5xl">
                    {greeting(now)}, {first}
                  </h1>
                </div>
              </div>
              <dl className="flex gap-8">
                <div className="flex flex-col">
                  <dt className="text-xs text-muted-foreground">
                    Upcoming stays
                  </dt>
                  <dd className="text-3xl font-semibold tabular-nums">
                    {upcoming.length}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="text-xs text-muted-foreground">
                    Nights ahead
                  </dt>
                  <dd className="text-3xl font-semibold tabular-nums">
                    {nightsAhead}
                  </dd>
                </div>
              </dl>
            </header>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal y={32} delay={0.75}>
          <Tabs
            id="bookings"
            value={tab}
            onValueChange={setTab}
            className="scroll-mt-32 gap-8"
          >
            <TabsList className="h-12 rounded-full p-1">
              <TabsTrigger value="bookings" className="rounded-full px-6">
                My bookings
              </TabsTrigger>
              <TabsTrigger value="profile" className="rounded-full px-6">
                Profile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              {upcoming.length + past.length === 0 ? (
                <Empty className="rounded-2xl border border-dashed bg-card py-16">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Suitcase />
                    </EmptyMedia>
                    <EmptyTitle>No stays booked yet</EmptyTitle>
                    <EmptyDescription>
                      When you book a villa with {user.email}, it will appear
                      here with your dates and receipt.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      asChild
                      size="lg"
                      className="h-12 rounded-full px-6"
                    >
                      <Link to="/stays">
                        Book your stay
                        <ArrowRight data-icon="inline-end" weight="bold" />
                      </Link>
                    </Button>
                  </EmptyContent>
                </Empty>
              ) : (
                <LayoutGroup>
                  <div className="flex flex-col gap-12">
                    <BookingList
                      title="Upcoming"
                      items={upcoming}
                      past={false}
                      now={now}
                    />
                    <BookingList
                      title="Past and cancelled"
                      items={past}
                      past
                      now={now}
                    />
                  </div>
                </LayoutGroup>
              )}
            </TabsContent>

            <TabsContent value="profile">
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Your details</CardTitle>
                  <CardDescription>
                    To change these, write to us and we will update them within
                    a day.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    {[
                      { label: "Full name", value: user.name },
                      { label: "Email", value: user.email },
                      { label: "Mobile", value: user.phone || "Not added" },
                      { label: "Member since", value: fmt(user.joinedAt) },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex min-w-0 flex-col gap-1 rounded-xl bg-muted px-4 py-3"
                      >
                        <dt className="text-xs text-muted-foreground">
                          {row.label}
                        </dt>
                        <dd className="font-semibold break-words">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="h-10 rounded-full px-4"
                    onClick={signOut}
                  >
                    <SignOut data-icon="inline-start" />
                    Sign out
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    className="h-10 rounded-full px-4"
                  >
                    <Link to="/contact">Contact the team</Link>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </Reveal>
      </div>
    </>
  )
}
