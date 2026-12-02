import { Hero } from "./sections/Hero"
import { TaglineReveal } from "./sections/TaglineReveal"
import { OneDay } from "./sections/OneDay"
import { Stays } from "./sections/Stays"
import { Experiences } from "./sections/Experiences"
import { GettingHere } from "./sections/GettingHere"
import { GuestStories } from "./sections/GuestStories"
import { PhotoBand } from "./sections/PhotoBand"
import { Faq } from "./sections/Faq"
import { FinalCta } from "./sections/FinalCta"

export default function HomePage() {
  return (
    <>
      <title>Aranya · A cliffside retreat in the Western Ghats</title>
      <meta
        name="description"
        content="Twenty seven villas on a forested ridge above the Mulshi valley, two hours from Pune. Book your stay at Aranya."
      />
      <Hero />
      <TaglineReveal />
      <OneDay />
      <Stays />
      <Experiences />
      <GettingHere />
      <GuestStories />
      <PhotoBand />
      <Faq />
      <FinalCta />
    </>
  )
}
