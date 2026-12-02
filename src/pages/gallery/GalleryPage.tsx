import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowsOut } from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import { img } from "@/data/site"
import { FilterPills } from "@/pages/experiences/FilterPills"
import { NightCta } from "@/pages/experiences/NightCta"
import { CATEGORIES, PHOTOS, type GalleryCategory } from "./gallery-data"
import { Lightbox } from "./Lightbox"
import { MonsoonBand } from "./MonsoonBand"
import { cn } from "@/lib/utils"
import { ScrollTrigger } from "@/lib/gsap"

const FLUID = [0.32, 0.72, 0, 1] as const
type Filter = "all" | GalleryCategory

export default function GalleryPage() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>("all")
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  // Filtering changes the page height; re-measure pinned sections below once the grid settles.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => window.clearTimeout(t)
  }, [filter])
  const photos = filter === "all" ? PHOTOS : PHOTOS.filter((p) => p.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Seen from the ridge"
        intro="Villas, food, forest and the night sky, photographed across all three seasons on the property."
        image={img("ghats-ridge")}
        imageAlt="Layered ridges of the Western Ghats fading into haze"
      />

      <section aria-label="Photo gallery" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="sticky top-24 z-30 mb-12 flex justify-center">
          <FilterPills
            id="gallery-filter"
            label="Filter photos by category"
            options={CATEGORIES}
            value={filter}
            onChange={setFilter}
          />
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {photos.length} photos
        </p>

        {/* CSS columns masonry. Re-keyed per filter so the set fades in fresh. */}
        <motion.ul
          key={filter}
          className="columns-2 gap-4 md:gap-6 lg:columns-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {photos.map((photo, i) => (
            <motion.li
              key={photo.src}
              className="mb-4 break-inside-avoid md:mb-6"
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(48px)", filter: "blur(10px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, ease: FLUID, delay: (i % 3) * 0.08 }}
            >
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Open photo: ${photo.caption}`}
                onClick={() => {
                  setIndex(i)
                  setOpen(true)
                }}
                className="group relative block w-full overflow-hidden rounded-xl md:rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105 group-active:scale-[1.02]",
                    photo.aspect
                  )}
                />
                <span className="pointer-events-none absolute inset-x-4 bottom-4 flex translate-y-4 items-center justify-between gap-4 rounded-xl bg-background/90 px-4 py-2 text-left opacity-0 backdrop-blur-md transition-[opacity,transform] duration-500 ease-fluid group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="truncate text-sm font-semibold text-foreground">{photo.caption}</span>
                  <ArrowsOut className="shrink-0 text-foreground" aria-hidden />
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      <MonsoonBand />

      <NightCta
        eyebrow="See it yourself"
        title="Photos only get you so far"
        text="The light changes every hour on the ridge. Come for two nights and you will take home a camera roll of your own."
        secondary={{ label: "Explore the villas", to: "/stays" }}
      />

      <Lightbox photos={photos} index={index} open={open} onOpenChange={setOpen} onIndexChange={setIndex} />
    </>
  )
}
