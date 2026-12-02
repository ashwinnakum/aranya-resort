import { TEAM, img } from "@/data/site"
import { CountUp, ParallaxImage, Reveal, WordReveal } from "@/components/motion/primitives"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const chef = TEAM.find((t) => t.name === "Meenal Sawant") ?? TEAM[1]

const FACTS = [
  { value: 41, suffix: "", label: "ingredients grown on our farm" },
  { value: 3, suffix: "", label: "generations of family recipes" },
  { value: 18, suffix: " km", label: "furthest any vegetable travels" },
]

/** Chef introduction with a scrubbed tagline and a parallax photo. */
export function ChefStory() {
  return (
    <section aria-labelledby="chef-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <WordReveal
        text="We cook what the ridge gives us that morning. Rice from the terraces, kokum from the coast, and smoke from the same wood stove Meenal's grandmother used."
        className="max-w-5xl text-3xl leading-tight font-semibold tracking-tight md:text-5xl"
      />

      <div className="mt-24 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <ParallaxImage
          src={img("thali-leaf")}
          alt="A Konkan thali served on a banana leaf with rice, curries and pickles"
          className="aspect-[4/5] rounded-3xl lg:col-span-6"
        />
        <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
          <Reveal y={24} className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarFallback style={{ backgroundColor: chef.color }} className="text-lg font-semibold text-white">
                {chef.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 id="chef-heading" className="text-2xl font-semibold tracking-tight">{chef.name}</h2>
              <p className="text-sm text-muted-foreground">{chef.role}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} y={24}>
            <p className="text-lg text-muted-foreground">
              {chef.bio} She grew up in Malvan, trained in Mumbai and came to Aranya in 2019 with a notebook of recipes
              her aaji never wrote down anywhere else.
            </p>
          </Reveal>
          <Reveal delay={0.2} y={24}>
            <blockquote className="border-l-2 border-clay pl-6 text-xl font-semibold tracking-tight">
              “If a dish needs a long list of ingredients, the ingredients are not good enough.”
            </blockquote>
          </Reveal>
          <dl className="grid grid-cols-3 gap-4 border-t pt-8">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-primary md:text-4xl">
                  <CountUp value={f.value} suffix={f.suffix} />
                </dd>
                <dd className="text-sm text-muted-foreground">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
