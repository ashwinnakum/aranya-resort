import { motion, useReducedMotion } from "motion/react"
import { Check } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { FLUID } from "@/pages/stays/shared"

export const STEPS = ["Stay", "Guest details", "Extras", "Review and confirm"] as const
const LABELS = STEPS

/** Numbered steps joined by a line that fills as you progress. Past steps are clickable. */
export function StepIndicator({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  const reduce = useReducedMotion()
  return (
    <nav aria-label="Booking progress" className="flex flex-col gap-4">
      <div className="relative">
        <span aria-hidden className="absolute top-5 right-[12.5%] left-[12.5%] h-px bg-border" />
        <motion.span
          aria-hidden
          className="absolute top-5 left-[12.5%] h-px w-3/4 origin-left bg-primary"
          initial={false}
          animate={{ transform: `scaleX(${step / (STEPS.length - 1)})` }}
          transition={{ duration: reduce ? 0 : 0.9, ease: FLUID }}
        />
        <ol className="relative grid grid-cols-4">
        {LABELS.map((label, i) => {
          const done = i < step
          const current = i === step
          return (
            <li key={label} className="relative flex flex-col items-center gap-2">
              <button
                type="button"
                disabled={!done}
                onClick={() => onJump(i)}
                aria-current={current ? "step" : undefined}
                aria-label={`Step ${i + 1}, ${label}${done ? ", completed. Go back to this step" : current ? ", current step" : ""}`}
                className={cn(
                  "relative grid size-10 place-items-center rounded-full border bg-background text-sm font-semibold tabular-nums transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  done && "cursor-pointer border-primary bg-primary text-primary-foreground hover:bg-primary/85 active:scale-95",
                  current && "border-primary text-primary",
                  !done && !current && "text-muted-foreground"
                )}
              >
                {current && !reduce && (
                  <motion.span
                    layoutId="step-ring"
                    className="absolute -inset-1 rounded-full border-2 border-primary/30"
                    transition={{ duration: 0.8, ease: FLUID }}
                  />
                )}
                {done ? (
                  <motion.span initial={{ opacity: 0, transform: "scale(0.6)" }} animate={{ opacity: 1, transform: "scale(1)" }} transition={{ duration: 0.5, ease: FLUID }}>
                    <Check weight="bold" aria-hidden />
                  </motion.span>
                ) : (
                  i + 1
                )}
              </button>
              <span className={cn("hidden text-center text-sm font-semibold sm:block", current ? "text-foreground" : "text-muted-foreground")}>{label}</span>
            </li>
          )
        })}
        </ol>
      </div>
      <p className="text-center text-sm font-semibold sm:hidden" aria-live="polite">
        Step {step + 1} of {STEPS.length}, {LABELS[step]}
      </p>
    </nav>
  )
}
