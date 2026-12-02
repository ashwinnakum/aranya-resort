import { Link } from "react-router"
import { ArrowRight, HandHeart, Leaf, Tree } from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import {
  CountUp,
  MaskImage,
  ParallaxImage,
  Reveal,
  RevealGroup,
  RevealItem,
  SplitHeading,
  WordReveal,
} from "@/components/motion/primitives"
import { Magnetic } from "@/components/motion/MagneticButton"
import { Button } from "@/components/ui/button"
import { STATS, TEAM, img } from "@/data/site"
import { Timeline } from "./Timeline"

const VALUES = [
  {
    icon: Tree,
    title: "Forest first",
    text: "Every path, villa and light was placed around the trees. If a design needed an old tree to go, we changed the design.",
  },
  {
    icon: HandHeart,
    title: "Local hands",
    text: "71 of our 84 team members come from villages within 20 km. Our potters, weavers and musicians are neighbours.",
  },
  {
    icon: Leaf,
    title: "Quiet luxury",
    text: "No televisions, no piped music, no rush. Luxury here is linen dried in the sun, slow mornings and a valley to yourself.",
  },
]

const GREEN = [
  { value: 84, suffix: "%", label: "of our power comes from solar panels on the ridge" },
  { value: 0, suffix: "", label: "single use plastic bottles, straws or toiletries" },
  { value: 31400, suffix: "", label: "native trees planted since 2017, all by hand" },
  { value: 1940000, suffix: " L", label: "of monsoon rain harvested every year" },
]

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">{children}</p>
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A homecoming on the ridge"
        intro="Aranya began as one woman's promise to the hills she grew up in. Twelve years later, it is still a small place, run by the people who live here."
        image={img("ghats-ridge")}
        imageAlt="The Western Ghats ridge at golden hour, with forest falling into the valley"
      />

      {/* Founder story */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-[5fr_6fr] md:items-center md:gap-16 md:py-32">
        <div className="relative">
          <MaskImage
            src={img("sunrise-lake")}
            alt="Sunrise over the lake that Aditi walked to as a child"
            className="aspect-[4/5] w-full rounded-3xl"
          />
          <Reveal delay={0.3} y={32} className="absolute -bottom-8 left-4 rounded-2xl bg-card px-6 py-4 shadow-xl shadow-black/5 sm:left-8">
            <p className="text-3xl font-semibold tabular-nums">11 years</p>
            <p className="text-sm text-muted-foreground">in hotels from Lyon to Lisbon</p>
          </Reveal>
        </div>
        <div className="flex flex-col gap-6 pt-8 md:pt-0">
          <Reveal y={24}>
            <Eyebrow>The founder</Eyebrow>
          </Reveal>
          <SplitHeading className="text-4xl font-semibold tracking-tight md:text-5xl">
            Aditi left Mulshi at 19. She came back to stay.
          </SplitHeading>
          <Reveal delay={0.1} y={32}>
            <div className="flex flex-col gap-4 text-lg text-muted-foreground">
              <p>
                Aditi Deshmukh grew up three valleys away, in a house where the monsoon arrived through the roof. After
                eleven years running hotels across Europe, she kept noticing that the finest rooms she managed felt
                nothing like home.
              </p>
              <p>
                In 2014 she bought a bare, overgrazed slope above Mulshi with a simple rule: build less, plant more, and
                hire the neighbours. Every villa since has been drawn by hand on site, around the trees that were already
                there.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2} y={24}>
            <p className="text-sm font-semibold">Aditi Deshmukh, founder and host</p>
          </Reveal>
        </div>
      </section>

      {/* Tagline */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6 md:pb-32">
        <WordReveal
          className="text-3xl leading-tight font-semibold tracking-tight md:text-5xl"
          text="We did not want to build a resort in the forest. We wanted to grow a forest with a few quiet rooms inside it, and let the ridge set the pace for everyone who stays."
        />
      </section>

      {/* Timeline */}
      <section className="bg-mist py-24 md:py-32" aria-labelledby="timeline-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-16 flex flex-col gap-4 md:mb-24 md:items-center md:text-center">
            <Reveal y={24}>
              <Eyebrow>Ten years, slowly</Eyebrow>
            </Reveal>
            <SplitHeading className="max-w-[680px] text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="timeline-title">From bare slope to living forest</span>
            </SplitHeading>
          </div>
          <Timeline />
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32" aria-label="Aranya in numbers">
        <RevealGroup className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <RevealItem key={s.label} className="flex flex-col gap-2 border-t pt-6">
              <CountUp value={s.value} suffix={s.suffix} className="text-5xl font-semibold tracking-tight md:text-6xl" />
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 md:pb-32" aria-labelledby="values-title">
        <div className="mb-12 flex flex-col gap-4">
          <Reveal y={24}>
            <Eyebrow>Our values</Eyebrow>
          </Reveal>
          <SplitHeading className="max-w-[680px] text-4xl font-semibold tracking-tight md:text-5xl">
            <span id="values-title">Three rules we have never broken</span>
          </SplitHeading>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-3" stagger={0.12}>
          {VALUES.map((v, i) => (
            <RevealItem key={v.title}>
              <article className="group flex h-full flex-col gap-8 rounded-3xl border bg-card p-8 transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/5">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-[-8deg]">
                    <v.icon className="size-6" weight="duotone" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground tabular-nums">0{i + 1}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-semibold tracking-tight">{v.title}</h3>
                  <p className="text-muted-foreground">{v.text}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 md:pb-32" aria-labelledby="team-title">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Reveal y={24}>
              <Eyebrow>The people</Eyebrow>
            </Reveal>
            <SplitHeading className="max-w-[680px] text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="team-title">The hosts you will meet by lunch</span>
            </SplitHeading>
          </div>
          <Reveal y={24}>
            <p className="max-w-[360px] text-muted-foreground">
              Four of the 84 people who run Aranya, most of them born within a few kilometres of the ridge.
            </p>
          </Reveal>
        </div>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {TEAM.map((m) => (
            <RevealItem key={m.name}>
              <article
                tabIndex={0}
                className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl p-6 text-white outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
                style={{ backgroundColor: m.color }}
                aria-label={`${m.name}, ${m.role}`}
              >
                <span
                  className="text-8xl font-semibold tracking-tighter text-white/90 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-fine:group-hover:-translate-y-2 pointer-fine:group-hover:scale-90 pointer-fine:group-hover:opacity-40"
                  aria-hidden
                >
                  {m.initials}
                </span>
                <div className="flex flex-col gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{m.name}</h3>
                    <p className="text-sm text-white/75">{m.role}</p>
                  </div>
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-fine:grid-rows-[0fr] pointer-fine:group-hover:grid-rows-[1fr] pointer-fine:group-focus-visible:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm text-white/90 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-fine:translate-y-4 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:translate-y-0 pointer-fine:group-focus-visible:opacity-100">
                      <span className="block pt-2">{m.bio}</span>
                    </p>
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Sustainability band */}
      <section className="night bg-background text-foreground" aria-labelledby="green-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Reveal y={24}>
              <Eyebrow>Sustainability</Eyebrow>
            </Reveal>
            <SplitHeading className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span id="green-title">Measured every month, not promised once</span>
            </SplitHeading>
            <Reveal y={24} delay={0.1}>
              <p className="text-lg text-muted-foreground">
                We publish these numbers to guests every quarter, and an outside auditor from Pune checks them each
                year. When we miss a target, we say so.
              </p>
            </Reveal>
            <ParallaxImage
              src={img("stars-trees")}
              alt="The Milky Way above trees planted on the ridge"
              className="mt-4 hidden aspect-[4/3] rounded-3xl lg:block"
            />
          </div>
          <RevealGroup className="grid content-center gap-x-8 gap-y-12 sm:grid-cols-2" stagger={0.1}>
            {GREEN.map((g) => (
              <RevealItem key={g.label} className="flex flex-col gap-2 border-t pt-6">
                <CountUp value={g.value} suffix={g.suffix} className="text-5xl font-semibold tracking-tight text-clay md:text-6xl" />
                <p className="max-w-[280px] text-muted-foreground">{g.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 border-t px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="text-2xl font-semibold tracking-tight">Come and see the forest for yourself.</p>
          <Magnetic>
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-base">
              <Link to="/stays">
                Explore our stays
                <ArrowRight data-icon="inline-end" weight="bold" />
              </Link>
            </Button>
          </Magnetic>
        </div>
      </section>
    </>
  )
}
