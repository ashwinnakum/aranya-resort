import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Info } from "@phosphor-icons/react"
import { LogoMark } from "@/components/layout/Logo"
import { TESTIMONIALS, img } from "@/data/site"
import { FLUID } from "./authShared"

const SLIDES = [
  { src: img("hero"), alt: "The Western Ghats valley below Aranya", t: TESTIMONIALS[0] },
  { src: img("sunrise-lake"), alt: "Mist lifting off the lake below the ridge at sunrise", t: TESTIMONIALS[1] },
  { src: img("stars-trees"), alt: "Milky Way above the forest canopy at night", t: TESTIMONIALS[2] },
]

/**
 * Left: full height photo panel that slowly zooms (Ken Burns) and crossfades
 * between three moments, each with a guest quote. Right: the form.
 */
function PhotoPanel() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  // Auto advancing content is motion too, so it stays still for reduced motion.
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7000)
    return () => window.clearInterval(id)
  }, [reduce])

  const slide = SLIDES[index]

  return (
    <div className="relative h-72 overflow-hidden bg-night sm:h-96 lg:sticky lg:top-0 lg:h-svh">
      <AnimatePresence>
        <motion.img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className="absolute inset-0 size-full object-cover will-change-transform"
          initial={{ opacity: 0, transform: "scale(1.02)" }}
          animate={{ opacity: 1, transform: reduce ? "scale(1.02)" : "scale(1.14)" }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.8, ease: FLUID },
            transform: { duration: 9, ease: "linear" },
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" aria-hidden />

      <div className="absolute inset-x-0 bottom-0 hidden flex-col gap-8 p-12 text-white lg:flex">
        <LogoMark className="size-10 text-white/90" />
        <AnimatePresence mode="wait">
          <motion.figure
            key={slide.t.name}
            className="flex max-w-[520px] flex-col gap-4"
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-16px)", filter: "blur(8px)" }}
            transition={{ duration: 0.9, ease: FLUID }}
          >
            <blockquote className="text-2xl leading-snug font-semibold tracking-tight">“{slide.t.quote}”</blockquote>
            <figcaption className="text-sm text-white/75">
              {slide.t.name}, {slide.t.from} · {slide.t.stay}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="flex gap-2" aria-hidden>
          {SLIDES.map((s, i) => (
            <span key={s.src} className="relative h-0.5 w-12 overflow-hidden rounded-full bg-white/25">
              {i === index && (
                <motion.span
                  className="absolute inset-0 origin-left bg-white"
                  initial={{ transform: "scaleX(0)" }}
                  animate={{ transform: "scaleX(1)" }}
                  transition={{ duration: reduce ? 0 : 7, ease: "linear" }}
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}) {
  const reduce = useReducedMotion()
  return (
    <section className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      <PhotoPanel />
      <div className="flex items-center justify-center px-4 py-16 sm:px-8 lg:px-16 lg:pt-32 lg:pb-16">
        <motion.div
          className="flex w-full max-w-[440px] flex-col gap-8"
          initial={reduce ? false : { opacity: 0, transform: "translateY(40px)", filter: "blur(10px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.7, ease: FLUID }}
        >
          <header className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">{eyebrow}</p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
            <p className="text-base text-muted-foreground">{description}</p>
          </header>
          {children}
          {footer && <div className="text-sm text-muted-foreground">{footer}</div>}
          <p className="flex items-start gap-2 rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
            <Info className="mt-1 size-4 shrink-0" aria-hidden />
            <span>
              Demo: accounts are stored only in this browser. Please do not use a real password. Read our{" "}
              <Link to="/policies/privacy" className="font-semibold text-foreground underline-offset-4 hover:underline">
                privacy policy
              </Link>
              .
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
