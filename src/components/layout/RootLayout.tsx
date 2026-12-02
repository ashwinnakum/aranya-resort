import { Suspense } from "react"
import { Outlet, useLocation } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { SmoothScroll } from "@/components/motion/SmoothScroll"
import { LogoMark } from "./Logo"

const FLUID = [0.32, 0.72, 0, 1] as const

/** A forest-green curtain sweeps up on every route change. */
function RouteCurtain() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-forest text-sand"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.9, ease: FLUID, delay: 0.15 }}
      >
        <LogoMark className="size-12" />
      </motion.div>
    </AnimatePresence>
  )
}

function PageFallback() {
  return <div className="min-h-svh bg-background" aria-busy />
}

export function RootLayout() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[70] -translate-y-20 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <RouteCurtain />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </SmoothScroll>
  )
}
