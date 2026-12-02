import { Moon, Star, Sun, SunHorizon, type Icon } from "@phosphor-icons/react"
import type { Experience } from "@/data/site"

export type TimeOfDay = Experience["time"]

export const TIME_META: Record<TimeOfDay, { label: string; icon: Icon; window: string }> = {
  dawn: { label: "Dawn", icon: SunHorizon, window: "5:45 am to 8:30 am" },
  day: { label: "Day", icon: Sun, window: "9:00 am to 4:30 pm" },
  dusk: { label: "Dusk", icon: Moon, window: "5:30 pm to 7:45 pm" },
  night: { label: "Night", icon: Star, window: "8:00 pm onwards" },
}

/** Extra detail shown in the experience dialog. */
export const EXPERIENCE_DETAILS: Record<string, { meet: string; group: string; bring: string[] }> = {
  "sunrise-yoga": { meet: "East deck, by the brass bell", group: "Up to 12 guests", bring: ["Loose layers, mornings dip to 14°C", "A water bottle", "Nothing else, mats and shawls are ready"] },
  "forest-walk": { meet: "Reception, 6:10 am", group: "Up to 8 guests", bring: ["Closed walking shoes", "Binoculars, or borrow ours", "Insect repellent", "A light rain jacket from June to September"] },
  "waterfall-trek": { meet: "Jeep bay behind the Hearth", group: "Up to 10 guests", bring: ["Trail shoes with good grip", "Swimwear and a quick dry towel", "Sunscreen and a cap", "A change of clothes for the ride back"] },
  "infinity-pool": { meet: "Pool deck, level two", group: "Open to all guests", bring: ["Swimwear", "Sunscreen, reef safe if you have it", "A book for the day bed"] },
  "tea-estate": { meet: "Reception, 8:30 am", group: "Up to 6 guests", bring: ["Comfortable shoes for the slopes", "A hat", "Space in your bag for 200 g of tea"] },
  "sunset-spa": { meet: "Spa pavilion, 15 minutes early", group: "1 or 2 guests", bring: ["Nothing at all", "Tell us about allergies when you book"] },
  "konkan-dinner": { meet: "The Hearth, 7:30 pm", group: "Up to 14 guests at one long table", bring: ["An appetite", "Tell us about allergies by noon"] },
  stargazing: { meet: "Observatory deck above Cliff Villa", group: "Up to 10 guests", bring: ["A warm layer, it gets cold on the ridge", "A red torch, or borrow ours", "Your phone for a photo through the eyepiece"] },
  bonfire: { meet: "Fire circle by the lawn", group: "Open to all guests", bring: ["A shawl or jacket", "Requests for the musicians"] },
}
