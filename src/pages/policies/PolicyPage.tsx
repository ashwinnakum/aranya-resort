import { useEffect, useState, type MouseEvent } from "react"
import { Link, useParams } from "react-router"
import { useLenis } from "lenis/react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, FileText, Info } from "@phosphor-icons/react"
import { Reveal, SplitHeading } from "@/components/motion/primitives"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { cn } from "@/lib/utils"
import { LAST_UPDATED, POLICIES, type Block, type Policy } from "./policyContent"

const FLUID = [0.32, 0.72, 0, 1] as const
const HEADER_OFFSET = -112

/** Links between the three policies, with a pill that glides to the active one. */
function PolicySwitcher({ active }: { active?: Policy["slug"] }) {
  const reduce = useReducedMotion()
  return (
    <nav aria-label="Policies" className="w-full overflow-x-auto">
      <ul className="inline-flex gap-1 rounded-full border bg-card/60 p-1">
        {POLICIES.map((p) => {
          const on = p.slug === active
          return (
            <li key={p.slug} className="relative">
              {on && (
                <motion.span
                  layoutId={reduce ? undefined : "policy-pill"}
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ duration: 0.6, ease: FLUID }}
                  aria-hidden
                />
              )}
              <Link
                to={`/policies/${p.slug}`}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative block rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-500 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {p.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function PolicyHero({ policy }: { policy?: Policy }) {
  return (
    <section className="night bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pt-40 pb-16 sm:px-6 md:pt-48">
        <div className="flex flex-col gap-4">
          <Reveal y={24} delay={0.5}>
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Policies</p>
          </Reveal>
          <SplitHeading as="h1" trigger="load" delay={0.6} className="text-5xl font-semibold tracking-tight md:text-6xl">
            {policy?.title ?? "Policy not found"}
          </SplitHeading>
          {policy && (
            <Reveal y={24} delay={0.8}>
              <p className="max-w-[680px] text-lg text-muted-foreground">{policy.intro}</p>
            </Reveal>
          )}
        </div>
        <Reveal y={24} delay={0.9}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <PolicySwitcher active={policy?.slug} />
            {policy && <p className="text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>
  if ("list" in block)
    return (
      <ul className="flex flex-col gap-2">
        {block.list.map((item) => (
          <li key={item} className="flex gap-4">
            <span className="mt-3 size-1.5 shrink-0 rounded-full bg-clay" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  return (
    <dl className="overflow-hidden rounded-2xl border">
      {block.table.map(([k, v], i) => (
        <div key={k} className={cn("grid gap-1 px-4 py-3 sm:grid-cols-2 sm:gap-4", i % 2 === 0 ? "bg-card" : "bg-muted/60")}>
          <dt className="text-foreground">{k}</dt>
          <dd className="font-semibold text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Sticky table of contents + sections. Keyed by slug so state resets per policy. */
function PolicyBody({ policy }: { policy: Policy }) {
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(policy.sections[0].id)

  // Highlight the section that sits in the upper third of the screen.
  useEffect(() => {
    const els = policy.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: "-25% 0px -65% 0px" }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [policy])

  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    if (lenis) lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.4 })
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET, behavior: reduce ? "auto" : "smooth" })
    window.history.replaceState(null, "", `#${id}`)
    setActive(id)
    el.focus({ preventScroll: true })
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[260px_1fr] lg:gap-24">
      <aside className="lg:sticky lg:top-32 lg:self-start">
        <nav aria-label="On this page" className="flex flex-col gap-4 rounded-2xl border bg-card p-6 lg:border-0 lg:bg-transparent lg:p-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">On this page</p>
          <ol className="relative flex flex-col border-l">
            {policy.sections.map((s, i) => {
              const on = s.id === active
              return (
                <li key={s.id} className="relative">
                  {on && (
                    <motion.span
                      layoutId={reduce ? undefined : `toc-${policy.slug}`}
                      className="absolute top-0 bottom-0 -left-px w-0.5 rounded-full bg-clay"
                      transition={{ duration: 0.5, ease: FLUID }}
                      aria-hidden
                    />
                  )}
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => jump(e, s.id)}
                    aria-current={on ? "location" : undefined}
                    className={cn(
                      "flex gap-2 rounded-r-lg py-2 pr-2 pl-4 text-sm transition-colors duration-500 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      on ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span className="tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>
      </aside>

      <article className="flex max-w-[720px] min-w-0 flex-col gap-16">
        <Reveal y={32}>
          <Alert>
            <Info />
            <AlertTitle>This is a fictional demo</AlertTitle>
            <AlertDescription>
              Aranya is not a real resort. This policy is sample content written for a portfolio project and is not
              legal advice.
            </AlertDescription>
          </Alert>
        </Reveal>

        {policy.sections.map((s, i) => (
          <section key={s.id} id={s.id} tabIndex={-1} className="scroll-mt-32 outline-none" aria-labelledby={`${s.id}-title`}>
            <Reveal y={40}>
              <div className="flex flex-col gap-4">
                <p className="text-sm font-semibold text-clay tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${s.id}-title`} className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {s.title}
                </h2>
                <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                  {s.body.map((b, j) => (
                    <BlockView key={j} block={b} />
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        ))}

        <Reveal y={32}>
          <div className="flex flex-col gap-4 rounded-3xl bg-mist p-8">
            <h2 className="text-xl font-semibold tracking-tight">Still have a question?</h2>
            <p className="text-muted-foreground">
              Write to stay@aranya-retreat.in or call +91 98221 46073. A person, not a bot, will answer.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild className="h-10 rounded-full px-4">
                <Link to="/contact">
                  Contact us
                  <ArrowRight data-icon="inline-end" weight="bold" />
                </Link>
              </Button>
              {POLICIES.filter((p) => p.slug !== policy.slug).map((p) => (
                <Button key={p.slug} asChild variant="outline" className="h-10 rounded-full px-4">
                  <Link to={`/policies/${p.slug}`}>{p.title}</Link>
                </Button>
              ))}
            </div>
          </div>
        </Reveal>
      </article>
    </div>
  )
}

export default function PolicyPage() {
  const { policy: slug } = useParams()
  const policy = POLICIES.find((p) => p.slug === slug)

  return (
    <>
      <PolicyHero key={policy?.slug ?? "missing"} policy={policy} />
      {policy ? (
        <PolicyBody key={policy.slug} policy={policy} />
      ) : (
        <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
          <Empty className="rounded-3xl border border-dashed bg-card py-16">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText />
              </EmptyMedia>
              <EmptyTitle>We could not find that policy</EmptyTitle>
              <EmptyDescription>
                There is no policy called “{slug}”. These are the three we publish:
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row flex-wrap justify-center gap-2">
              {POLICIES.map((p) => (
                <Button key={p.slug} asChild variant="outline" className="h-10 rounded-full px-4">
                  <Link to={`/policies/${p.slug}`}>{p.title}</Link>
                </Button>
              ))}
            </EmptyContent>
          </Empty>
        </div>
      )}
    </>
  )
}
