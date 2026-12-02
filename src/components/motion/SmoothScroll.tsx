import { useEffect, type ReactNode } from "react"
import { useLocation } from "react-router"
import { ReactLenis, useLenis } from "lenis/react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

/** Keeps GSAP ScrollTrigger in sync with Lenis and resets scroll on route change. */
function LenisBridge() {
  const lenis = useLenis(() => ScrollTrigger.update())
  const { pathname } = useLocation()

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    // Let the new page mount, then recalculate trigger positions.
    const t = window.setTimeout(() => {
      // Pins created later (e.g. after a breakpoint change) must run in page order.
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    }, 120)
    return () => window.clearTimeout(t)
  }, [pathname, lenis])

  return null
}

/** Lenis smooth scrolling driven by GSAP's ticker. Disabled for reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const update = (time: number) => {
      const lenis = (window as unknown as { __lenis?: { raf: (t: number) => void } }).__lenis
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  if (prefersReducedMotion()) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.09, autoRaf: false }} ref={(r) => {
      ;(window as unknown as { __lenis?: unknown }).__lenis = r?.lenis
    }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  )
}

/** Scroll to an element or the top, through Lenis when available. */
export function useSmoothScrollTo() {
  const lenis = useLenis()
  return (target: string | number | HTMLElement) => {
    if (lenis) lenis.scrollTo(target, { duration: 1.4 })
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" })
    else if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
    else target.scrollIntoView({ behavior: "smooth" })
  }
}
