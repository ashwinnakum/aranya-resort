import { img } from "@/data/site"

export type GalleryCategory = "villas" | "nature" | "food" | "wellness" | "night"

export interface Photo {
  src: string
  alt: string
  caption: string
  category: GalleryCategory
  /** Tailwind aspect class, fixed so masonry never shifts while images load. */
  aspect: string
}

const p = (name: string, category: GalleryCategory, aspect: string, caption: string, alt: string): Photo => ({
  src: img(name),
  category,
  aspect,
  caption,
  alt,
})

export const PHOTOS: Photo[] = [
  p("villa-cliff", "villas", "aspect-[4/5]", "Cliff Villa at first light", "Cliff Villa with its glass front and deck over the valley"),
  p("misty-peaks", "nature", "aspect-[3/2]", "Mist on the Kurdugad peaks", "Mist drifting between forested peaks"),
  p("thali-leaf", "food", "aspect-square", "Sunday thali on banana leaf", "A thali served on a banana leaf"),
  p("spa-stones", "wellness", "aspect-[3/4]", "River basalt, warmed for the sunset ritual", "Smooth dark stones stacked in the spa"),
  p("stars", "night", "aspect-[4/5]", "The Milky Way from the observatory deck", "The Milky Way stretching across a dark sky"),
  p("pool-view", "villas", "aspect-[3/2]", "The infinity pool at noon", "An infinity pool that meets the valley"),
  p("forest-trail", "nature", "aspect-[3/4]", "The old cattle trail, 6:40 am", "A forest trail under tall trees"),
  p("breakfast", "food", "aspect-[4/3]", "Breakfast on the Ridge Terrace", "A breakfast spread of fruit, breads and juice"),
  p("yoga-lake", "wellness", "aspect-[3/2]", "Sunrise flow by the lake", "A person practising yoga beside a lake at sunrise"),
  p("villa-forest", "villas", "aspect-[3/4]", "Forest Suite among the teak", "The Forest Suite surrounded by trees"),
  p("campfire", "night", "aspect-square", "Saturday bonfire", "Flames rising from a bonfire at night"),
  p("waterfall", "nature", "aspect-[4/5]", "The hidden falls in August", "A waterfall pouring through green forest"),
  p("spa-orchid", "wellness", "aspect-square", "Orchids from the spa garden", "A white orchid in the spa"),
  p("villa-pool", "villas", "aspect-[4/3]", "Pool House deck", "The private pool of the Pool House"),
  p("sunset-ridge", "nature", "aspect-[3/2]", "Copper hour on the ridge", "Sunset light over a mountain ridge"),
  p("thali", "food", "aspect-[4/5]", "Konkan thali at the Hearth", "A thali with small bowls of curry, rice and bread"),
  p("stars-trees", "night", "aspect-[3/4]", "Stars above the jamun trees", "Stars over the silhouettes of trees"),
  p("villa-suite", "villas", "aspect-[3/2]", "Monsoon Loft under the glass roof", "A bright suite with a large bed and wide windows"),
  p("tea-estate", "nature", "aspect-[4/3]", "Tea rows, 40 minutes away", "Rows of tea bushes on a green hillside"),
  p("spa-facial", "wellness", "aspect-[4/5]", "Kokum butter facial", "A guest receiving a facial at the spa"),
  p("breakfast-plate", "food", "aspect-square", "Fruit from the farm", "A plate of fresh fruit and breakfast"),
  p("hammock", "wellness", "aspect-[3/2]", "Afternoon in the hammock", "A hammock strung between trees"),
  p("couple-sunset", "night", "aspect-[4/3]", "Last light from the terrace", "A couple watching the sunset together"),
  p("green-hills", "nature", "aspect-[3/4]", "The valley in September", "Bright green hills after the monsoon"),
]

export const CATEGORIES: { value: "all" | GalleryCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "villas", label: "Villas" },
  { value: "nature", label: "Nature" },
  { value: "food", label: "Food" },
  { value: "wellness", label: "Wellness" },
  { value: "night", label: "Night" },
]
