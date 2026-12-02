import { Clock, Users } from "@phosphor-icons/react"
import { img } from "@/data/site"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/primitives"

const VENUES = [
  { name: "Ridge Terrace", text: "Open air tables on the cliff edge. Breakfast in the clouds, cocktails at sunset.", hours: "7:00 am to 11:30 pm", seats: "48 seats", image: img("couple-sunset"), alt: "A couple watching the sunset from a terrace table" },
  { name: "The Hearth", text: "Our wood fire kitchen and long table. Konkan thali at lunch, tasting dinner at night.", hours: "12:30 pm to 10:30 pm", seats: "32 seats", image: img("dining-window"), alt: "A warm dining room with tables beside tall windows" },
  { name: "Poolside", text: "Light plates, cold pressed juices and kokum sherbet delivered to your day bed.", hours: "10:00 am to 7:00 pm", seats: "Day beds", image: img("breakfast-plate"), alt: "A plated breakfast with fruit and juice by the pool" },
]

/** Three dining venues with a slow image zoom on hover. */
export function Venues() {
  return (
    <section aria-labelledby="venues-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-12 flex flex-col gap-4">
        <Reveal y={24}>
          <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Where to eat</p>
        </Reveal>
        <h2 id="venues-heading" className="text-4xl font-semibold tracking-tight md:text-5xl">Three tables, three moods</h2>
      </div>
      <RevealGroup className="grid gap-8 md:grid-cols-3" stagger={0.12}>
        {VENUES.map((v) => (
          <RevealItem key={v.name}>
            <article className="group flex flex-col gap-6">
              <div className="aspect-[3/4] overflow-hidden rounded-3xl">
                <img
                  src={v.image}
                  alt={v.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-clay">{v.name}</h3>
                <p className="text-base text-muted-foreground">{v.text}</p>
                <p className="flex flex-wrap items-center gap-4 pt-2 text-sm font-semibold">
                  <span className="flex items-center gap-2"><Clock aria-hidden />{v.hours}</span>
                  <span className="flex items-center gap-2"><Users aria-hidden />{v.seats}</span>
                </p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
