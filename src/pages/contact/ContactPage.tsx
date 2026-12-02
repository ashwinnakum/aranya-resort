import { ArrowUpRight, Car, Clock, EnvelopeSimple, MapPinLine, Phone, Train, AirplaneTilt } from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import { Reveal, RevealGroup, RevealItem, SplitHeading } from "@/components/motion/primitives"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SITE, img } from "@/data/site"
import { ContactForm } from "./ContactForm"
import { MAPS_URL, MapCard } from "./MapCard"

const CARDS = [
  { icon: Phone, label: "Call or WhatsApp", value: SITE.phone, note: "7 am to 10 pm, every day", href: SITE.phoneHref },
  { icon: EnvelopeSimple, label: "Email", value: SITE.email, note: "Reply within 4 working hours", href: `mailto:${SITE.email}` },
  { icon: MapPinLine, label: "Find us", value: "Kurdugad Ridge, Mulshi", note: SITE.address, href: MAPS_URL, external: true },
  { icon: Clock, label: "Check in and out", value: `${SITE.checkIn} / ${SITE.checkOut}`, note: "Early arrival on request, from ₹3,200" },
]

const ROUTES = [
  {
    id: "road",
    icon: Car,
    title: "By road",
    summary: "1 h 40 min from Pune, 3 h 20 min from Mumbai",
    body: [
      "From Pune, take the Paud road through Pirangut and Mulshi town, then follow the Tamhini road for 9 km. Turn left at the Kurdugad sign.",
      "From Mumbai, leave the expressway at the Lonavala exit and come down via Bhushi dam and Amby Valley road.",
      "The last 6 km is a narrow ghat road with 14 hairpin bends. Any car can manage it; please drive slowly after dark. Free parking and EV charging at the gate.",
    ],
  },
  {
    id: "rail",
    icon: Train,
    title: "By rail",
    summary: "Lonavala station is 52 km away",
    body: [
      "Lonavala is on the main Mumbai to Pune line, and most Deccan Queen and Intercity trains stop there.",
      "Our driver meets you at platform 1 with an Aranya sign. The transfer costs ₹2,400 each way and takes about 1 h 30 min.",
      "Pune Junction (58 km) also works if your train does not stop at Lonavala.",
    ],
  },
  {
    id: "air",
    icon: AirplaneTilt,
    title: "By air",
    summary: "Pune airport is 64 km away",
    body: [
      "Pune International Airport (PNQ) has direct flights from Delhi, Bengaluru, Hyderabad, Goa and most metro cities.",
      "We pick up from arrivals for ₹3,850 each way in a seven seater SUV. Please book at least 48 hours before you land.",
      "Flying into Mumbai (BOM) adds about two hours by road; we can arrange that transfer for ₹9,600.",
    ],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real person on the ridge"
        intro="No call centre, no chatbot. Your message reaches the same small team that will welcome you at the gate."
        image={img("misty-peaks")}
        imageAlt="Layers of misty peaks above the Mulshi valley at dawn"
      />

      {/* Contact cards */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 md:pt-24" aria-label="Ways to reach us">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {CARDS.map((c) => {
            const inner = (
              <>
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-rotate-6">
                    <c.icon className="size-6" weight="duotone" aria-hidden />
                  </span>
                  {c.href && (
                    <ArrowUpRight
                      className="size-5 text-muted-foreground transition-[transform,color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-clay"
                      aria-hidden
                    />
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">{c.label}</p>
                  <p className="text-lg font-semibold break-words">{c.value}</p>
                  <p className="text-sm text-muted-foreground">{c.note}</p>
                </div>
              </>
            )
            const cls =
              "group flex h-full flex-col gap-8 rounded-3xl border bg-card p-6 outline-none transition-[transform,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:border-clay/40 hover:shadow-2xl hover:shadow-black/5 focus-visible:ring-4 focus-visible:ring-ring/50 active:translate-y-0 active:duration-150"
            return (
              <RevealItem key={c.label}>
                {c.href ? (
                  <a href={c.href} className={cls} {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </RevealItem>
            )
          })}
        </RevealGroup>
      </section>

      {/* Form + map */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <Reveal y={48}>
          <ContactForm />
        </Reveal>

        <div className="flex flex-col gap-12">
          <Reveal y={48} delay={0.1}>
            <MapCard />
          </Reveal>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Reveal y={24}>
                <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">How to reach</p>
              </Reveal>
              <SplitHeading className="text-3xl font-semibold tracking-tight">Getting up the ridge</SplitHeading>
            </div>
            <Reveal y={32} delay={0.1}>
              <Accordion type="single" collapsible defaultValue="road" className="flex flex-col gap-2">
                {ROUTES.map((r) => (
                  <AccordionItem key={r.id} value={r.id} className="rounded-2xl border bg-card px-4 last:border-b">
                    <AccordionTrigger className="items-center gap-4 py-4 hover:no-underline">
                      <span className="flex items-center gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted">
                          <r.icon className="size-5" aria-hidden />
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="text-base font-semibold">{r.title}</span>
                          <span className="text-sm font-normal text-muted-foreground">{r.summary}</span>
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="flex flex-col gap-2 pb-2 pl-12 text-sm text-muted-foreground">
                        {r.body.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
