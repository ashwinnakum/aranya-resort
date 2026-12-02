import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowsDownUp, HouseLine } from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import { Reveal, SplitHeading, WordReveal, refreshScroll } from "@/components/motion/primitives"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { img, VILLAS } from "@/data/site"
import { CompareTable } from "./CompareTable"
import { VillaRow } from "./VillaRow"
import { FLUID } from "./shared"

type GuestFilter = "all" | "2" | "3" | "5"
type Sort = "recommended" | "price-asc" | "price-desc" | "size"

const GUEST_FILTERS: { value: GuestFilter; label: string; match: (g: number) => boolean }[] = [
  { value: "all", label: "All", match: () => true },
  { value: "2", label: "2 guests", match: (g) => g === 2 },
  { value: "3", label: "3 or more", match: (g) => g >= 3 },
  { value: "5", label: "5 guests", match: (g) => g >= 5 },
]

const SORTS: { value: Sort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "size", label: "Largest first" },
]

export default function StaysPage() {
  const reduce = useReducedMotion()
  const [guests, setGuests] = useState<GuestFilter>("all")
  const [sort, setSort] = useState<Sort>("recommended")

  const villas = useMemo(() => {
    const match = GUEST_FILTERS.find((f) => f.value === guests)?.match ?? (() => true)
    const list = VILLAS.filter((v) => match(v.guests))
    if (sort === "price-asc") list.sort((a, b) => a.pricePerNight - b.pricePerNight)
    if (sort === "price-desc") list.sort((a, b) => b.pricePerNight - a.pricePerNight)
    if (sort === "size") list.sort((a, b) => b.size - a.size)
    return list
  }, [guests, sort])

  // Rows that keep their place fire no layout callback, so refresh triggers after every filter change.
  useEffect(() => {
    const t = window.setTimeout(refreshScroll, 900)
    return () => window.clearTimeout(t)
  }, [guests, sort])

  const reset = () => {
    setGuests("all")
    setSort("recommended")
  }

  return (
    <>
      <PageHero
        eyebrow="Stays"
        title="Four ways to sleep above the valley"
        intro="Every villa faces the Mulshi valley, with breakfast from our farm and a naturalist walk on the house."
        image={img("villa-cliff")}
        imageAlt="Glass walled villa on a cliff edge above a misty valley"
      />

      <section aria-labelledby="stays-heading" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <Reveal y={24}>
              <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Choose your stay</p>
            </Reveal>
            <div id="stays-heading">
              <SplitHeading as="h2" className="max-w-[680px] text-4xl font-semibold tracking-tight md:text-5xl">Villas and suites, 27 keys in all</SplitHeading>
            </div>
          </div>

          <Reveal y={24} delay={0.15}>
            <div
              role="toolbar"
              aria-label="Filter and sort stays"
              className="flex flex-col gap-4 rounded-3xl border bg-card p-2 sm:flex-row sm:items-center"
            >
              <ToggleGroup
                type="single"
                value={guests}
                onValueChange={(v) => v && setGuests(v as GuestFilter)}
                aria-label="Filter by guests"
                spacing={1}
                className="w-full flex-wrap sm:w-auto"
              >
                {GUEST_FILTERS.map((f) => (
                  <ToggleGroupItem
                    key={f.value}
                    value={f.value}
                    className="h-10 rounded-full px-4 text-sm font-semibold transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {f.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
                <SelectTrigger aria-label="Sort stays" className="h-10 w-full rounded-full px-4 sm:w-52">
                  <ArrowsDownUp aria-hidden />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-lenis-prevent position="popper" align="end">
                  <SelectGroup>
                    {SORTS.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          Showing {villas.length} of {VILLAS.length} stays
        </p>

        <motion.ol layout={!reduce} className="relative mt-12 flex flex-col gap-24" transition={{ duration: 0.8, ease: FLUID }}>
          <AnimatePresence mode="popLayout" initial={false} onExitComplete={refreshScroll}>
            {villas.map((v, i) => (
              <motion.li
                key={v.slug}
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(48px) scale(0.98)" }}
                animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-24px) scale(0.98)" }}
                transition={{ duration: 0.8, ease: FLUID }}
                onLayoutAnimationComplete={refreshScroll}
              >
                <VillaRow villa={v} index={i} flip={i % 2 === 1} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ol>

        <AnimatePresence>
          {villas.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: FLUID }}>
              <Empty className="border bg-card py-24">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <HouseLine aria-hidden />
                  </EmptyMedia>
                  <EmptyTitle className="text-lg">No stays match those filters</EmptyTitle>
                  <EmptyDescription>Try a different group size, or show every villa again.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button onClick={reset} className="h-10 rounded-full px-4 font-semibold">
                    Show all stays
                  </Button>
                </EmptyContent>
              </Empty>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="night bg-background py-24 text-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <WordReveal
            text="Every stay includes breakfast from our farm, a guided forest walk and a valley that goes quiet after dark."
            className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl"
          />
        </div>
      </section>

      <section aria-labelledby="compare-heading" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mb-12 flex flex-col gap-4">
          <Reveal y={24}>
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Side by side</p>
          </Reveal>
          <div id="compare-heading">
            <SplitHeading as="h2" className="text-4xl font-semibold tracking-tight md:text-5xl">Compare the stays</SplitHeading>
          </div>
        </div>
        <CompareTable />
      </section>
    </>
  )
}
