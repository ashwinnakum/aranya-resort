import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, House } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion/MagneticButton"
import { img } from "@/data/site"

const FLUID = [0.32, 0.72, 0, 1] as const
// The route curtain covers the first ~1s of every page, so start after it.
const START = 0.8

/** Branded 404: a night sky, three digits drifting like lanterns, two ways home. */
export default function NotFoundPage() {
  const reduce = useReducedMotion()

  return (
    <section className="night relative isolate grid min-h-svh place-items-center overflow-hidden bg-background px-4 pt-32 pb-24 text-foreground">
      <motion.img
        src={img("stars")}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
        initial={reduce ? false : { transform: "scale(1.15)", opacity: 0 }}
        animate={{ transform: "scale(1)", opacity: 0.7 }}
        transition={{ duration: 2.4, ease: FLUID }}
      />
      <div className="absolute inset-0 -z-10 bg-night/55" aria-hidden />

      <div className="flex flex-col items-center gap-8 text-center">
        <p className="sr-only">Error 404, page not found.</p>
        <div className="flex items-center gap-2 sm:gap-4 lg:my-12 lg:scale-150" aria-hidden>
          {["4", "0", "4"].map((digit, i) => (
            <motion.span
              key={i}
              className="block text-8xl leading-none font-bold tracking-tighter tabular-nums sm:text-9xl"
              initial={reduce ? false : { opacity: 0, transform: "translateY(80px)", filter: "blur(16px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
              transition={{ duration: 1.4, delay: START + i * 0.12, ease: FLUID }}
            >
              <motion.span
                className="block"
                animate={reduce ? undefined : { transform: ["translateY(0px)", "translateY(-18px)", "translateY(0px)"] }}
                transition={{ duration: 5.2 + i * 0.7, delay: START + 1.4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              >
                {digit}
              </motion.span>
            </motion.span>
          ))}
        </div>

        <motion.div
          className="flex max-w-[520px] flex-col items-center gap-4"
          initial={reduce ? false : { opacity: 0, transform: "translateY(24px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 1, delay: START + 0.5, ease: FLUID }}
        >
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">This trail does not lead anywhere</h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            The page you were looking for has moved or never existed. The ridge is still right where you left it.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <Magnetic>
              <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
                <Link to="/">
                  <House data-icon="inline-start" weight="bold" />
                  Back home
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-6 text-base">
                <Link to="/stays">
                  See our stays
                  <ArrowRight data-icon="inline-end" weight="bold" />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
