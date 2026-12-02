import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { CaretLeft, CaretRight, MagnifyingGlassPlus } from "@phosphor-icons/react"
import { RevealGroup, RevealItem } from "@/components/motion/primitives"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Villa } from "@/data/site"
import { cn } from "@/lib/utils"
import { altFor, FLUID } from "./shared"

/** Photo grid; each photo opens a lightbox with prev/next and arrow keys. */
export function VillaGallery({ villa }: { villa: Villa }) {
  const reduce = useReducedMotion()
  const photos = villa.gallery
  const [open, setOpen] = useState(false)
  const [[index, dir], setView] = useState<[number, number]>([0, 1])

  const go = (step: number) => setView(([i]) => [(i + step + photos.length) % photos.length, step])
  const openAt = (i: number) => {
    setView([i, 1])
    setOpen(true)
  }
  const alt = (i: number) => altFor(photos[i], `${villa.name}, photo ${i + 1}`)

  return (
    <>
      <RevealGroup className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4" stagger={0.1}>
        {photos.map((src, i) => (
          <RevealItem key={src} className={cn("h-full", i === 0 && "col-span-2 md:row-span-2", i === 1 && "col-span-2")}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group relative block size-full overflow-hidden rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]"
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${alt(i)}`}
            >
              <span className={cn("block", i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full" : i === 1 ? "aspect-[2/1]" : "aspect-square")}>
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
              </span>
              <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-black/25 group-hover:opacity-100 group-focus-visible:bg-black/25 group-focus-visible:opacity-100">
                <MagnifyingGlassPlus className="size-8" aria-hidden />
              </span>
            </button>
          </RevealItem>
        ))}
      </RevealGroup>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-lenis-prevent
          className="max-w-[calc(100%-2rem)] gap-4 border-0 bg-black p-2 text-white sm:max-w-5xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1)
            if (e.key === "ArrowLeft") go(-1)
          }}
        >
          <DialogTitle className="sr-only">{villa.name} photos</DialogTitle>
          <DialogDescription className="sr-only">Use the left and right arrow keys to move between photos.</DialogDescription>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:aspect-[16/10]">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={index}
                src={photos[index]}
                alt={alt(index)}
                custom={dir}
                variants={{
                  enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * 8}%) scale(1.04)` }),
                  center: { opacity: 1, transform: "translateX(0%) scale(1)" },
                  exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * -8}%) scale(0.98)` }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: FLUID }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-4 px-2 pb-2">
            <p className="text-sm text-white/80 tabular-nums" aria-live="polite">
              {index + 1} / {photos.length}
              <span className="sr-only">, {alt(index)}</span>
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon-lg" className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white" onClick={() => go(-1)} aria-label="Previous photo">
                <CaretLeft aria-hidden />
              </Button>
              <Button variant="outline" size="icon-lg" className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white" onClick={() => go(1)} aria-label="Next photo">
                <CaretRight aria-hidden />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
