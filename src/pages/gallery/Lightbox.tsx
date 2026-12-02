import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog"
import { useLenisLock } from "@/pages/experiences/use-lenis-lock"
import type { Photo } from "./gallery-data"

const FLUID = [0.32, 0.72, 0, 1] as const

/**
 * Full screen dark viewer. Arrow keys, buttons and horizontal swipes move
 * between photos; images crossfade with a gentle scale settle.
 */
export function Lightbox({
  photos,
  index,
  open,
  onOpenChange,
  onIndexChange,
}: {
  photos: Photo[]
  index: number
  open: boolean
  onOpenChange: (o: boolean) => void
  onIndexChange: (i: number) => void
}) {
  const reduce = useReducedMotion()
  const [dir, setDir] = useState(1)
  useLenisLock(open)

  const total = photos.length
  const photo = photos[index]
  const go = (step: number) => {
    if (!total) return
    setDir(step)
    onIndexChange((index + step + total) % total)
  }

  // Preload neighbours so the crossfade never waits on the network.
  useEffect(() => {
    if (!open || !total) return
    ;[1, -1].forEach((s) => {
      const im = new Image()
      im.src = photos[(index + s + total) % total].src
    })
  }, [open, index, total, photos])

  if (!photo) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-black/90 duration-500 supports-backdrop-filter:backdrop-blur-md" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1)
            if (e.key === "ArrowLeft") go(-1)
          }}
          className="night fixed inset-0 z-50 flex flex-col bg-transparent text-foreground outline-none duration-500 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
        >
          <DialogPrimitive.Title className="sr-only">Photo viewer</DialogPrimitive.Title>

          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <p className="text-sm font-semibold tabular-nums text-white/80" aria-live="polite">
              {index + 1} / {total}
            </p>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon-lg" className="rounded-full text-white hover:bg-white/10 hover:text-white" aria-label="Close viewer">
                <X weight="bold" />
              </Button>
            </DialogPrimitive.Close>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
              <motion.img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                custom={dir}
                variants={{
                  enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * 48}px) scale(1.04)` }),
                  center: { opacity: 1, transform: "translateX(0px) scale(1)" },
                  exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${d * -48}px) scale(0.98)` }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.8, ease: FLUID }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80 || info.velocity.x < -400) go(1)
                  else if (info.offset.x > 80 || info.velocity.x > 400) go(-1)
                }}
                className="max-h-full max-w-full cursor-grab touch-pan-y rounded-2xl object-contain select-none active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>

            <Button
              variant="secondary"
              size="icon-lg"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-4 hidden size-12 -translate-y-1/2 rounded-full md:inline-flex md:left-8"
            >
              <CaretLeft weight="bold" />
            </Button>
            <Button
              variant="secondary"
              size="icon-lg"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-4 hidden size-12 -translate-y-1/2 rounded-full md:inline-flex md:right-8"
            >
              <CaretRight weight="bold" />
            </Button>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-6 md:justify-center md:px-8">
            <Button variant="secondary" size="icon-lg" onClick={() => go(-1)} aria-label="Previous photo" className="size-12 rounded-full md:hidden">
              <CaretLeft weight="bold" />
            </Button>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={photo.src}
                initial={{ opacity: 0, transform: "translateY(8px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: "translateY(-8px)" }}
                transition={{ duration: 0.4, ease: FLUID }}
                className="text-center text-base font-semibold text-white"
              >
                {photo.caption}
              </motion.p>
            </AnimatePresence>
            <Button variant="secondary" size="icon-lg" onClick={() => go(1)} aria-label="Next photo" className="size-12 rounded-full md:hidden">
              <CaretRight weight="bold" />
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
