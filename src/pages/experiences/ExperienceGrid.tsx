import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, CheckCircle, Clock, MapPin, Plus, Users, X } from "@phosphor-icons/react"
import { toast } from "sonner"
import { EXPERIENCES, formatINR, type Experience } from "@/data/site"
import { MaskImage } from "@/components/motion/primitives"
import { ScrollTrigger } from "@/lib/gsap"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { FilterPills, FLUID, type FilterOption } from "./FilterPills"
import { EXPERIENCE_DETAILS, TIME_META, type TimeOfDay } from "./experience-meta"
import { useLenisLock } from "./use-lenis-lock"

type Filter = "all" | TimeOfDay

const OPTIONS: FilterOption<Filter>[] = [
  { value: "all", label: "All" },
  ...(Object.keys(TIME_META) as TimeOfDay[]).map((t) => ({ value: t, label: TIME_META[t].label, icon: TIME_META[t].icon })),
]

const priceLabel = (p: number | null) => (p === null ? "Included" : `${formatINR(p)} per guest`)

function TimeBadge({ time, className }: { time: TimeOfDay; className?: string }) {
  const { label, icon: IconCmp } = TIME_META[time]
  return (
    <Badge variant="secondary" className={className}>
      <IconCmp weight="fill" data-icon="inline-start" aria-hidden />
      {label}
    </Badge>
  )
}

function ExperienceCard({ exp, onOpen }: { exp: Experience; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex w-full flex-col gap-4 rounded-2xl text-left outline-none focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <MaskImage
          src={exp.image}
          alt={exp.title}
          className="aspect-[4/5] transition-transform duration-1000 ease-fluid group-hover:scale-105 group-active:scale-[1.02]"
        />
        <TimeBadge time={exp.time} className="absolute top-4 left-4 h-7 bg-background/85 px-3 backdrop-blur-md" />
        <span
          aria-hidden
          className="absolute right-4 bottom-4 grid size-12 translate-y-2 place-items-center rounded-full bg-background text-foreground opacity-0 transition-[opacity,transform] duration-500 ease-fluid group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          <ArrowUpRight weight="bold" />
        </span>
      </div>
      <div className="flex flex-col gap-2 px-1">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock aria-hidden />
          <span>{exp.duration}</span>
          <span aria-hidden>·</span>
          <span className={exp.price === null ? "font-semibold text-primary" : "font-semibold text-foreground"}>
            {priceLabel(exp.price)}
          </span>
        </div>
        <h3 className="text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-clay">{exp.title}</h3>
        <p className="line-clamp-2 text-base text-muted-foreground">{exp.description}</p>
      </div>
    </button>
  )
}

function ExperienceDialog({ exp, open, onClose }: { exp: Experience | null; open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  useLenisLock(open)
  const details = exp ? EXPERIENCE_DETAILS[exp.slug] : undefined

  const addToStay = () => {
    if (!exp) return
    toast.success(`${exp.title} added to your stay`, {
      description: "We will hold a place for you. Choose your dates to confirm.",
      action: { label: "Choose dates", onClick: () => navigate("/book") },
    })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[88svh] grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-4xl md:grid-cols-2 md:grid-rows-1"
      >
        {exp && (
          <>
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:h-full">
              <motion.img
                key={exp.slug}
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 size-full object-cover"
                initial={{ scale: 1.12, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: FLUID }}
              />
              <TimeBadge time={exp.time} className="absolute top-4 left-4 h-7 bg-background/85 px-3 backdrop-blur-md" />
            </div>
            <div data-lenis-prevent className="flex flex-col gap-6 overflow-y-auto p-6 md:max-h-[88svh] md:p-8">
              <div className="flex flex-col gap-2 pr-12">
                <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">{TIME_META[exp.time].window}</p>
                <DialogTitle className="text-3xl leading-tight font-semibold tracking-tight">{exp.title}</DialogTitle>
              </div>
              <DialogDescription className="text-base text-muted-foreground">{exp.description}</DialogDescription>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex flex-col gap-1">
                  <dt className="flex items-center gap-2 text-muted-foreground"><Clock aria-hidden />Duration</dt>
                  <dd className="font-semibold">{exp.duration}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-muted-foreground">Price</dt>
                  <dd className="font-semibold">{priceLabel(exp.price)}</dd>
                </div>
                {details && (
                  <>
                    <div className="flex flex-col gap-1">
                      <dt className="flex items-center gap-2 text-muted-foreground"><MapPin aria-hidden />Meet at</dt>
                      <dd className="font-semibold">{details.meet}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="flex items-center gap-2 text-muted-foreground"><Users aria-hidden />Group</dt>
                      <dd className="font-semibold">{details.group}</dd>
                    </div>
                  </>
                )}
              </dl>
              {details && (
                <>
                  <Separator />
                  <div className="flex flex-col gap-4">
                    <h4 className="text-base font-semibold">What to bring</h4>
                    <ul className="flex flex-col gap-2">
                      {details.bring.map((b, i) => (
                        <motion.li
                          key={b}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                          initial={{ opacity: 0, transform: "translateY(8px)" }}
                          animate={{ opacity: 1, transform: "translateY(0px)" }}
                          transition={{ duration: 0.6, delay: 0.25 + i * 0.06, ease: FLUID }}
                        >
                          <CheckCircle weight="fill" className="mt-0.5 shrink-0 text-primary" aria-hidden />
                          {b}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                <Button size="lg" onClick={addToStay} className="h-12 rounded-full px-6 text-base font-semibold">
                  <Plus data-icon="inline-start" weight="bold" />
                  Add to my stay
                </Button>
                <Button asChild variant="ghost" size="lg" className="h-12 rounded-full px-4 text-base font-semibold">
                  <Link to="/book">See dates</Link>
                </Button>
              </div>
            </div>
            <DialogClose asChild>
              <Button variant="secondary" size="icon-lg" className="absolute top-4 right-4 rounded-full shadow-md" aria-label="Close">
                <X weight="bold" />
              </Button>
            </DialogClose>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

/** Sticky time filter + animated grid of experience cards. */
export function ExperienceGrid() {
  const [filter, setFilter] = useState<Filter>("all")
  const [active, setActive] = useState<Experience | null>(null)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  // Filtering changes the page height; re-measure pinned sections below once the grid settles.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => window.clearTimeout(t)
  }, [filter])
  const items = filter === "all" ? EXPERIENCES : EXPERIENCES.filter((e) => e.time === filter)

  return (
    <section aria-labelledby="experiences-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="experiences-heading" className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
          Plan your days by the light
        </h2>
        <p className="max-w-sm text-base text-muted-foreground">
          {EXPERIENCES.length} ways to spend a day on the ridge. Book ahead or decide over breakfast.
        </p>
      </div>

      <div className="sticky top-24 z-30 mb-12 flex justify-center">
        <FilterPills id="experience-filter" label="Filter by time of day" options={OPTIONS} value={filter} onChange={setFilter} />
      </div>

      <motion.ul layout={!reduce} className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((exp, i) => (
            <motion.li
              key={exp.slug}
              layout={!reduce}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              transition={{ duration: 0.7, ease: FLUID, delay: Math.min(i, 6) * 0.05 }}
            >
              <ExperienceCard exp={exp} onOpen={() => {
                  setActive(exp)
                  setOpen(true)
                }} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ExperienceDialog exp={active} open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
