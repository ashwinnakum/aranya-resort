import { useRef, useState } from "react"
import { useInView } from "motion/react"
import { Link, useParams } from "react-router"
import { startOfDay } from "date-fns"
import {
  ArrowLeft,
  Bathtub,
  Bed,
  Binoculars,
  Bird,
  Books,
  CloudRain,
  Coffee,
  CookingPot,
  Couch,
  Fire,
  ForkKnife,
  GameController,
  HouseLine,
  Leaf,
  Moon,
  Mountains,
  ProjectorScreen,
  Ruler,
  Shower,
  SpeakerHigh,
  Star,
  Sun,
  SwimmingPool,
  TeaBag,
  Umbrella,
  Users,
  VinylRecord,
  Waves,
  type Icon,
} from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import { CountUp, Reveal, RevealGroup, RevealItem, SplitHeading, WordReveal } from "@/components/motion/primitives"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { SITE, type Villa } from "@/data/site"
import { findVilla } from "@/pages/book/pricing"
import { BookingCard, MobileReserveBar, type StayDraft } from "./BookingCard"
import { OtherStays } from "./OtherStays"
import { VillaGallery } from "./VillaGallery"
import { altFor } from "./shared"

/** Picks an icon by keyword so new amenities still get a sensible one. */
const ICONS: [RegExp, Icon][] = [
  [/plunge|infinity|pool/i, SwimmingPool],
  [/shower/i, Shower],
  [/tub/i, Bathtub],
  [/espresso|coffee/i, Coffee],
  [/tea/i, TeaBag],
  [/speaker/i, SpeakerHigh],
  [/record/i, VinylRecord],
  [/daybed|day bed|couch/i, Couch],
  [/telescope/i, Star],
  [/binocular|bird hide/i, Binoculars],
  [/skylight|glass roof/i, Sun],
  [/library|reading/i, Books],
  [/hammock/i, Leaf],
  [/kitchen|chef/i, CookingPot],
  [/dining/i, ForkKnife],
  [/projector/i, ProjectorScreen],
  [/fire/i, Fire],
  [/board game/i, GameController],
  [/balcony|deck/i, Mountains],
  [/rain|monsoon/i, CloudRain],
  [/blackout/i, Moon],
  [/boots/i, Umbrella],
  [/bedroom|loft/i, Bed],
  [/bird/i, Bird],
]
const iconFor = (label: string): Icon => ICONS.find(([re]) => re.test(label))?.[1] ?? Waves

export default function VillaPage() {
  const { slug } = useParams()
  const villa = findVilla(slug)
  if (!villa) return <VillaNotFound />
  // key resets dates and gallery state when moving between villas.
  return <VillaDetail key={villa.slug} villa={villa} />
}

function VillaNotFound() {
  return (
    <section className="mx-auto flex min-h-svh max-w-7xl items-center px-4 pt-24 pb-24 sm:px-6">
      <Reveal className="w-full">
        <Empty className="border bg-card py-24">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HouseLine aria-hidden />
            </EmptyMedia>
            <EmptyTitle className="text-2xl font-semibold">We could not find that villa</EmptyTitle>
            <EmptyDescription>The link may be old, or the villa was renamed. All four stays are one click away.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild className="h-12 rounded-full px-6 text-base font-semibold active:scale-[0.98]">
              <Link to="/stays">
                <ArrowLeft data-icon="inline-start" aria-hidden />
                See all stays
              </Link>
            </Button>
          </EmptyContent>
        </Empty>
      </Reveal>
    </section>
  )
}

function VillaDetail({ villa }: { villa: Villa }) {
  const [today] = useState(() => startOfDay(new Date()))
  const [draft, setDraftState] = useState<StayDraft>({ range: undefined, guests: Math.min(2, villa.guests), pickerOpen: false })
  const setDraft = (d: Partial<StayDraft>) => setDraftState((prev) => ({ ...prev, ...d }))
  // Hide the mobile bar near the end of the page so it never covers the footer.
  const endRef = useRef<HTMLDivElement>(null)
  const atEnd = useInView(endRef, { margin: "100000px 0px 200px 0px" })

  const facts = [
    { icon: Ruler, label: "Size", value: <CountUp value={villa.size} suffix=" m²" /> },
    { icon: Users, label: "Sleeps", value: <>Up to {villa.guests}</> },
    { icon: Bed, label: "Beds", value: villa.beds },
    { icon: Mountains, label: "View", value: villa.view },
  ]

  return (
    <div>
      <PageHero
        height="tall"
        eyebrow={`Stays · ${villa.view}`}
        title={villa.name}
        intro={villa.short}
        image={villa.image}
        imageAlt={altFor(villa.image, villa.name)}
      >
        <Reveal delay={1.1} y={24}>
          <Link
            to="/stays"
            className="mt-8 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-white/80 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-white focus-visible:underline focus-visible:outline-none"
          >
            <ArrowLeft aria-hidden /> All stays
          </Link>
        </Reveal>
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-16 px-4 py-24 sm:px-6 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-24 lg:col-span-7">
          <section aria-labelledby="villa-about" className="flex flex-col gap-8">
            <Reveal y={24}>
              <h2 id="villa-about" className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">
                The villa
              </h2>
            </Reveal>
            <WordReveal text={villa.description} className="text-2xl font-semibold tracking-tight md:text-3xl" />
            <RevealGroup className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {facts.map((f) => (
                <RevealItem key={f.label} className="flex flex-col gap-2 rounded-2xl border bg-card p-6">
                  <f.icon className="size-6 text-clay" aria-hidden />
                  <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">{f.label}</span>
                  <span className="text-base font-semibold">{f.value}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          <section aria-labelledby="villa-highlights" className="flex flex-col gap-8">
            <div id="villa-highlights">
              <SplitHeading as="h2" className="text-3xl font-semibold tracking-tight md:text-4xl">Why guests choose it</SplitHeading>
            </div>
            <RevealGroup className="grid gap-4 sm:grid-cols-3" stagger={0.12}>
              {villa.highlights.map((h) => {
                const I = iconFor(h)
                return (
                  <RevealItem key={h} className="group flex flex-col gap-8 rounded-3xl bg-primary p-6 text-primary-foreground">
                    <I className="size-8 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-rotate-6 group-hover:scale-110" aria-hidden />
                    <span className="text-lg font-semibold">{h}</span>
                  </RevealItem>
                )
              })}
            </RevealGroup>
          </section>

          <section aria-labelledby="villa-amenities" className="flex flex-col gap-8">
            <div id="villa-amenities">
              <SplitHeading as="h2" className="text-3xl font-semibold tracking-tight md:text-4xl">In the villa</SplitHeading>
            </div>
            <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3" stagger={0.07}>
              {villa.amenities.map((a) => {
                const I = iconFor(a)
                return (
                  <RevealItem key={a} className="flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-muted">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <I className="size-5" aria-hidden />
                    </span>
                    <span className="text-sm font-semibold">{a}</span>
                  </RevealItem>
                )
              })}
            </RevealGroup>
            <p className="text-sm text-muted-foreground">
              Check in from {SITE.checkIn}, check out by {SITE.checkOut}. Fibre internet, filtered water and a stocked minibar in every stay.
            </p>
          </section>

          <section aria-labelledby="villa-gallery" className="flex flex-col gap-8">
            <div id="villa-gallery">
              <SplitHeading as="h2" className="text-3xl font-semibold tracking-tight md:text-4xl">A closer look</SplitHeading>
            </div>
            <VillaGallery villa={villa} />
          </section>
        </div>

        <aside className="hidden lg:col-span-5 lg:block" aria-label={`Book ${villa.name}`}>
          <div className="sticky top-32">
            <Reveal delay={0.2}>
              <BookingCard villa={villa} today={today} draft={draft} setDraft={setDraft} />
            </Reveal>
          </div>
        </aside>
      </div>

      <OtherStays current={villa} />
      <div ref={endRef} aria-hidden />
      <MobileReserveBar villa={villa} draft={draft} hidden={atEnd} />
    </div>
  )
}
