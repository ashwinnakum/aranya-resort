import { LayoutGroup, motion, useReducedMotion } from "motion/react"
import type { Icon } from "@phosphor-icons/react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

const FLUID = [0.32, 0.72, 0, 1] as const

export interface FilterOption<T extends string> {
  value: T
  label: string
  icon?: Icon
}

/**
 * Pill filter built on ToggleGroup. A single forest pill glides between
 * options (shared layoutId), so the eye follows the change.
 */
export function FilterPills<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
  className,
}: {
  id: string
  label: string
  options: FilterOption<T>[]
  value: T
  onChange: (v: T) => void
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <LayoutGroup id={id}>
      <ToggleGroup
        type="single"
        aria-label={label}
        value={value}
        // Radix sends "" when the active item is pressed again; keep one selected.
        onValueChange={(v) => v && onChange(v as T)}
        spacing={0}
        className={cn(
          "max-w-full flex-nowrap overflow-x-auto rounded-full border border-border/70 bg-background/80 p-1 shadow-lg shadow-black/5 backdrop-blur-xl [scrollbar-width:none]",
          className
        )}
      >
        {options.map((o) => {
          const active = o.value === value
          const IconCmp = o.icon
          return (
            <ToggleGroupItem
              key={o.value}
              value={o.value}
              className={cn(
                "relative h-10 rounded-full! px-4 text-sm font-semibold transition-colors duration-300 hover:bg-transparent data-[state=on]:bg-transparent active:scale-[0.97]",
                active ? "text-primary-foreground hover:text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.15 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                {IconCmp && <IconCmp weight={active ? "fill" : "regular"} aria-hidden />}
                {o.label}
              </span>
            </ToggleGroupItem>
          )
        })}
      </ToggleGroup>
    </LayoutGroup>
  )
}

export { FLUID }
