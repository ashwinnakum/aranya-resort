import { Link } from "react-router"
import { Reveal, SplitHeading } from "@/components/motion/primitives"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS, SITE } from "@/data/site"
import { Eyebrow } from "./shared"

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-background py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Questions</Eyebrow>
          <SplitHeading className="max-w-[440px] text-4xl font-semibold tracking-tight md:text-5xl">
            <span id="faq-title">Good to know before you go</span>
          </SplitHeading>
          <Reveal y={16}>
            <p className="max-w-[400px] text-base text-muted-foreground">
              Anything else, ask us. Call{" "}
              <a
                href={SITE.phoneHref}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {SITE.phone}
              </a>{" "}
              or{" "}
              <Link
                to="/contact"
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                write to us
              </Link>
              .
            </p>
          </Reveal>
        </div>
        <Reveal y={32}>
          <Accordion type="single" collapsible className="border-t">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="py-6 text-base font-semibold hover:no-underline md:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
