import { CalendarCheck } from "@phosphor-icons/react"
import { PageHero } from "@/components/layout/PageHero"
import { img } from "@/data/site"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion/MagneticButton"
import { Reveal } from "@/components/motion/primitives"
import { NightCta } from "@/pages/experiences/NightCta"
import { ChefStory } from "./ChefStory"
import { FarmToPlate } from "./FarmToPlate"
import { MenuTabs } from "./MenuTabs"
import { Venues } from "./Venues"
import { ReserveDialog } from "./ReserveDialog"

function ReserveButton({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ReserveDialog>
      <Button
        size="lg"
        variant={tone === "light" ? "secondary" : "default"}
        className="h-12 rounded-full px-8 text-base font-semibold"
      >
        <CalendarCheck data-icon="inline-start" weight="bold" />
        Reserve a table
      </Button>
    </ReserveDialog>
  )
}

export default function DiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Dining"
        title="Cooked over wood, grown on the ridge"
        intro="Konkan and Deshi food from our own farm, served on the cliff edge, by the fire or at your day bed."
        image={img("thali")}
        imageAlt="A Maharashtrian thali with rice, bhakri and small bowls of curry"
      >
        <Reveal delay={1.1} y={24} className="mt-8">
          <Magnetic>
            <ReserveButton />
          </Magnetic>
        </Reveal>
      </PageHero>
      <ChefStory />
      <FarmToPlate />
      <MenuTabs />
      <Venues />
      <NightCta
        eyebrow="Tonight at the Hearth"
        title="Seven courses, one long table, a fire that has been going since noon"
        text="Chef Meenal's Konkan dinner runs every evening at 7:30 pm for up to 14 guests. Book by 4 pm so she can plan the catch."
        action={
          <Magnetic>
            <ReserveButton tone="dark" />
          </Magnetic>
        }
        secondary={{ label: "See experiences", to: "/experiences" }}
      />
    </>
  )
}
