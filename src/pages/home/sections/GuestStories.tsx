import { Quotes } from "@phosphor-icons/react"
import { Marquee, Reveal, SplitHeading } from "@/components/motion/primitives"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { TESTIMONIALS } from "@/data/site"
import { Eyebrow } from "./shared"

export function GuestStories() {
  return (
    <section
      aria-labelledby="stories-title"
      className="overflow-hidden bg-mist py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6">
        <Eyebrow>Guest stories</Eyebrow>
        <SplitHeading className="max-w-[640px] text-4xl font-semibold tracking-tight md:text-5xl">
          <span id="stories-title">Postcards from the ridge</span>
        </SplitHeading>
        <Reveal y={16}>
          <p className="text-sm text-muted-foreground">
            Demo content. Guests and reviews are fictional.
          </p>
        </Reveal>
      </div>

      <Reveal y={48} className="mt-12">
        <Marquee speed={70}>
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex w-[300px] shrink-0 flex-col justify-between gap-8 rounded-3xl bg-card p-8 md:w-[380px]"
            >
              <div className="flex flex-col gap-4">
                <Quotes
                  weight="fill"
                  className="size-8 text-clay"
                  aria-hidden
                />
                <blockquote className="text-lg text-card-foreground">
                  {t.quote}
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-4">
                <Avatar className="size-12">
                  <AvatarFallback
                    className="font-semibold text-white"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">
                    {t.name}, {t.from}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {t.stay}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </Reveal>
    </section>
  )
}
