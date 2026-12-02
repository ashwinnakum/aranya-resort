import { useEffect } from "react"
import { useLenis } from "lenis/react"

/** Radix locks body scroll, but Lenis drives the root, so pause it while a dialog is open. */
export function useLenisLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis || !locked) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis, locked])
}
