import { useRef, type ElementType, type ReactNode } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import NumberFlowLite from "./CountUp"
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const FLUID = [0.32, 0.72, 0, 1] as const

/**
 * Heavy fade-up with blur when the element enters the viewport (IntersectionObserver
 * via motion's whileInView — never a raw scroll listener).
 */
export function Reveal({
  children,
  delay = 0,
  y = 64,
  className,
  as = "div",
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: "div" | "section" | "li" | "article" | "span"
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: FLUID }}
    >
      {children}
    </Comp>
  )
}

/** Staggered children reveal. Wrap items in <RevealGroup> and each in <RevealItem>. */
export function RevealGroup({ children, className, stagger = 0.08 }: { children: ReactNode; className?: string; stagger?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 48, filter: "blur(10px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: FLUID } },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Headline that rises line by line (GSAP SplitText with masks).
 * `trigger="load"` animates on mount (heroes); default animates on scroll into view.
 */
export function SplitHeading({
  children,
  as: Tag = "h2",
  className,
  trigger = "view",
  delay = 0,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  trigger?: "view" | "load"
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const split = SplitText.create(ref.current, { type: "lines,words", mask: "lines", linesClass: "split-line" })
      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.045,
        delay,
        scrollTrigger: trigger === "view" ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
      })
      return () => split.revert()
    },
    { scope: ref }
  )
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/**
 * Tagline section effect: every word starts muted and turns to full colour
 * one by one as the block scrolls through the viewport (scrubbed).
 */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useGSAP(
    () => {
      if (!ref.current) return
      const words = ref.current.querySelectorAll<HTMLSpanElement>("[data-word]")
      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1 })
        return
      }
      gsap.fromTo(
        words,
        { opacity: 0.28 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 42%", scrub: 0.6 },
        }
      )
    },
    { scope: ref }
  )
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline-block whitespace-pre opacity-30">
          {w}{" "}
        </span>
      ))}
    </p>
  )
}

/**
 * Image that drifts slower than the page (parallax) and scales in slightly.
 * Wrap in a sized container; the image overflows by `strength` percent.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  strength = 14,
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  strength?: number
  priority?: boolean
}) {
  const wrap = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!wrap.current || prefersReducedMotion()) return
      const imgEl = wrap.current.querySelector("img")
      gsap.fromTo(
        imgEl,
        { yPercent: -strength / 2, scale: 1.08 },
        {
          yPercent: strength / 2,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      )
    },
    { scope: wrap }
  )
  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover will-change-transform", imgClassName)}
        style={{ height: `${100 + strength}%`, top: `-${strength / 2}%` }}
      />
    </div>
  )
}

/** Image revealed by a clip-path wipe when it scrolls into view. */
export function MaskImage({
  src,
  alt,
  className,
  direction = "up",
}: {
  src: string
  alt: string
  className?: string
  direction?: "up" | "left" | "right"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()
  const hidden = {
    up: "inset(100% 0% 0% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  }[direction]
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
        initial={reduce ? false : { clipPath: hidden, scale: 1.25 }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: FLUID }}
      />
    </div>
  )
}

/** Infinite horizontal marquee (CSS-free, motion-driven). Duplicate content for a seamless loop. */
export function Marquee({ children, speed = 40, className }: { children: ReactNode; speed?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={cn("flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", className)}>
      {[0, 1].map((k) => (
        <motion.div
          key={k}
          aria-hidden={k === 1}
          className="flex shrink-0 gap-6 pr-6"
          animate={reduce ? undefined : { x: ["0%", "-100%"] }}
          transition={{ duration: speed, ease: "linear", repeat: Infinity }}
        >
          {children}
        </motion.div>
      ))}
    </div>
  )
}

/** Number that counts up when visible. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  return <NumberFlowLite value={value} suffix={suffix} className={className} />
}

/** Refresh ScrollTrigger after images load (layout shifts change trigger positions). */
export function refreshScroll() {
  ScrollTrigger.refresh()
}
