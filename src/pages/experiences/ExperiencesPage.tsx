import { PageHero } from "@/components/layout/PageHero"
import { img } from "@/data/site"
import { ExperienceGrid } from "./ExperienceGrid"
import { SeasonsSection } from "./SeasonsSection"
import { NightCta } from "./NightCta"

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Every hour has its own adventure"
        intro="Yoga as the mist lifts, a swim at the cliff edge, an astronomer after dinner. Our team of 14 guides plans each day around the light."
        image={img("forest-trail")}
        imageAlt="A narrow forest trail under tall trees in the Western Ghats"
      />
      <ExperienceGrid />
      <SeasonsSection />
      <NightCta
        eyebrow="Your days, planned"
        title="Tell us what you love and we will shape the days around it"
        text="Share a few interests when you book. Our hosts will draft a day by day plan and send it 72 hours before you arrive."
        secondary={{ label: "Ask the concierge", to: "/contact" }}
      />
    </>
  )
}
