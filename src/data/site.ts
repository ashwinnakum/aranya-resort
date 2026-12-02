/**
 * All demo content for Aranya (a fictional resort). Copy is written to feel
 * real; numbers are organic, not round. Images live in /public/images.
 */

export const SITE = {
  name: "Aranya",
  tagline: "A cliffside retreat in the Western Ghats",
  phone: "+91 98221 46073",
  phoneHref: "tel:+919822146073",
  email: "stay@aranya-retreat.in",
  address: "Plot 14, Kurdugad Ridge, Mulshi, Pune district, Maharashtra 412108",
  checkIn: "2:00 pm",
  checkOut: "11:00 am",
  coordinates: "18.4977° N, 73.4239° E",
} as const

export const img = (name: string) => `/images/${name}.webp`

export interface Villa {
  slug: string
  name: string
  short: string
  description: string
  image: string
  gallery: string[]
  pricePerNight: number
  size: number
  guests: number
  beds: string
  view: string
  highlights: string[]
  amenities: string[]
}

export const VILLAS: Villa[] = [
  {
    slug: "cliff-villa",
    name: "Cliff Villa",
    short: "Hangs over the valley edge, with a private plunge pool facing sunrise.",
    description:
      "Our most requested stay. Floor to ceiling glass opens onto a cantilevered deck 340 metres above the Mulshi valley. Mornings begin with mist rolling past the bed and end with the lights of distant villages below.",
    image: img("villa-cliff"),
    gallery: [img("villa-cliff"), img("pool-view"), img("sunrise-lake"), img("breakfast")],
    pricePerNight: 24800,
    size: 86,
    guests: 2,
    beds: "1 king bed",
    view: "Valley and sunrise",
    highlights: ["Private plunge pool", "Cantilevered deck", "Outdoor rain shower"],
    amenities: ["Plunge pool", "Rain shower", "Espresso bar", "Bose speaker", "Daybed", "Telescope"],
  },
  {
    slug: "forest-suite",
    name: "Forest Suite",
    short: "Tucked into old teak and jamun trees, with a reading nook and a soaking tub.",
    description:
      "Set 40 metres into the forest edge, the suite is wrapped in teak, stone and birdsong. A deep copper tub sits under a skylight, and the reading nook looks into a canopy where Malabar whistling thrushes nest every monsoon.",
    image: img("villa-forest"),
    gallery: [img("villa-forest"), img("forest-trail"), img("hammock"), img("spa-orchid")],
    pricePerNight: 17600,
    size: 64,
    guests: 2,
    beds: "1 king bed",
    view: "Forest canopy",
    highlights: ["Copper soaking tub", "Reading nook", "Bird hide balcony"],
    amenities: ["Soaking tub", "Skylight", "Library", "Tea station", "Hammock", "Binoculars"],
  },
  {
    slug: "pool-house",
    name: "Pool House",
    short: "Two bedrooms around a 14 metre infinity pool. Made for families and friends.",
    description:
      "A private two bedroom house with its own 14 metre infinity pool that seems to pour into the valley. The living room opens fully to the deck, and a private chef can cook dinner on the terrace on request.",
    image: img("villa-pool"),
    gallery: [img("villa-pool"), img("pool-deck"), img("thali"), img("couple-sunset")],
    pricePerNight: 38400,
    size: 152,
    guests: 5,
    beds: "2 king beds and 1 day bed",
    view: "Valley and lake",
    highlights: ["14 m infinity pool", "Two bedrooms", "Private chef on request"],
    amenities: ["Infinity pool", "Kitchen", "Dining terrace", "Projector", "Fire pit", "Board games"],
  },
  {
    slug: "monsoon-loft",
    name: "Monsoon Loft",
    short: "A split level loft with a glass roof, built for watching the rain arrive.",
    description:
      "Between June and September the Ghats turn electric green and the loft becomes a front row seat. Lie under the glass roof and listen to the rain, then step onto the balcony as waterfalls appear on the ridge opposite.",
    image: img("villa-suite"),
    gallery: [img("villa-suite"), img("misty-peaks"), img("waterfall"), img("breakfast-plate")],
    pricePerNight: 15900,
    size: 58,
    guests: 3,
    beds: "1 queen bed and 1 single loft bed",
    view: "Ridge and waterfalls",
    highlights: ["Glass roof", "Split level loft", "Monsoon balcony"],
    amenities: ["Glass roof", "Balcony", "Record player", "Tea station", "Rain boots", "Blackout blinds"],
  },
]

export interface Experience {
  slug: string
  title: string
  time: "dawn" | "day" | "dusk" | "night"
  duration: string
  price: number | null
  image: string
  description: string
}

export const EXPERIENCES: Experience[] = [
  { slug: "sunrise-yoga", title: "Sunrise yoga on the ridge", time: "dawn", duration: "75 min", price: null, image: img("yoga-lake"), description: "A slow hatha flow on the east deck as the valley fills with light. Mats, shawls and ginger tea are waiting." },
  { slug: "forest-walk", title: "Guided forest walk", time: "dawn", duration: "2 h 30 min", price: 1850, image: img("forest-trail"), description: "Walk the old cattle trail with our naturalist, Ketan. Expect hornbills, giant squirrels and wild karvy in bloom." },
  { slug: "waterfall-trek", title: "Hidden waterfall trek", time: "day", duration: "4 h", price: 2400, image: img("waterfall"), description: "A moderate trek to a seasonal falls only locals know. Packed lunch, swimming stop and a jeep ride back." },
  { slug: "infinity-pool", title: "Infinity pool afternoons", time: "day", duration: "Open 7 am to 9 pm", price: null, image: img("pool-view"), description: "A 28 metre heated pool on the cliff edge, with cold pressed juices and shaded day beds." },
  { slug: "tea-estate", title: "Tea estate visit", time: "day", duration: "Half day", price: 3200, image: img("tea-estate"), description: "Pluck, wither and roll your own tea at a family estate 40 minutes away, then taste five harvests." },
  { slug: "sunset-spa", title: "Sunset spa ritual", time: "dusk", duration: "90 min", price: 6400, image: img("spa-stones"), description: "Warm basalt stones from the river below, kokum butter and a slow abhyanga as the sky turns copper." },
  { slug: "konkan-dinner", title: "Konkan kitchen dinner", time: "dusk", duration: "2 h", price: 3600, image: img("thali"), description: "A seven course thali by chef Meenal Sawant, cooked over wood fire with produce from our own farm." },
  { slug: "stargazing", title: "Stargazing with an astronomer", time: "night", duration: "1 h 45 min", price: 2100, image: img("stars"), description: "No city glow for 60 kilometres. Our 10 inch Dobsonian telescope finds Saturn's rings on clear nights." },
  { slug: "bonfire", title: "Bonfire and folk music", time: "night", duration: "2 h", price: null, image: img("campfire"), description: "Every Saturday, musicians from Mulshi village play powada and abhang around the fire. Roasted corn included." },
]

export const DAY_MOMENTS = [
  { time: "dawn", clock: "6:12 am", title: "Wake above the clouds", text: "Mist pours through the valley below your deck. Yoga begins on the ridge as the first light catches the peaks.", image: img("yoga-lake") },
  { time: "day", clock: "12:40 pm", title: "Swim at the edge", text: "The infinity pool seems to spill into the forest. Lunch arrives at your day bed, cooked from the farm.", image: img("pool-view") },
  { time: "dusk", clock: "6:48 pm", title: "Let the sky turn copper", text: "Warm stones, kokum butter and the slowest hour of the day. The ridge glows, then fades to violet.", image: img("spa-stones") },
  { time: "night", clock: "10:05 pm", title: "Count the Milky Way", text: "No city glow for 60 kilometres. Our astronomer points out Saturn while the bonfire crackles below.", image: img("stars") },
] as const

export interface Testimonial {
  quote: string
  name: string
  from: string
  stay: string
  initials: string
  color: string
}

/** Demo testimonials — fictional guests, clearly a demo site. */
export const TESTIMONIALS: Testimonial[] = [
  { quote: "We woke up inside a cloud. I have stayed in a lot of hotels and nothing has felt this quiet.", name: "Nandini Rao", from: "Bengaluru", stay: "Cliff Villa, 3 nights", initials: "NR", color: "#2f4a3a" },
  { quote: "The waterfall trek was the highlight of our year. Ketan knew every bird by its call.", name: "Farhan and Zoya Merchant", from: "Mumbai", stay: "Forest Suite, 2 nights", initials: "FM", color: "#9c4526" },
  { quote: "Our kids still talk about seeing Saturn's rings. The staff remembered everyone's names by lunch.", name: "Rajeev Kulkarni", from: "Pune", stay: "Pool House, 4 nights", initials: "RK", color: "#5a6b8c" },
  { quote: "Came for the monsoon, stayed an extra night. The glass roof during a storm is unforgettable.", name: "Ishita Bhattacharya", from: "Kolkata", stay: "Monsoon Loft, 3 nights", initials: "IB", color: "#7a5c3e" },
  { quote: "The thali dinner alone is worth the drive. Chef Meenal sent us home with her kokum recipe.", name: "Arvind Menon", from: "Kochi", stay: "Cliff Villa, 2 nights", initials: "AM", color: "#3e6b5a" },
]

export const FAQS = [
  { q: "How far is Aranya from Pune and Mumbai?", a: "About 1 h 40 min from Pune and 3 h 20 min from Mumbai by road. The last 6 km is a scenic ghat road; any car can manage it." },
  { q: "Do you arrange airport or station transfers?", a: "Yes. We pick up from Pune airport for ₹3,850 each way and from Lonavala station for ₹2,400. Book at least 48 hours ahead." },
  { q: "Is the resort good for children?", a: "Children above 6 are welcome in every villa. The Pool House is best for families, and our naturalists run a junior explorer walk on weekends." },
  { q: "What is the best time to visit?", a: "October to February for clear skies and stargazing. June to September for the monsoon, when the waterfalls run and the valley turns green." },
  { q: "Are meals included?", a: "Breakfast is included in every stay. Lunch and dinner are à la carte, or choose the full board plan at checkout for ₹2,950 per guest per night." },
  { q: "Can I bring my pet?", a: "Dogs are welcome in the Forest Suite and Pool House for ₹1,500 per night, with a bed, bowls and a trail map for walks." },
  { q: "Is there mobile network and Wi‑Fi?", a: "Jio and Airtel work well on the ridge. Every villa has fibre Wi‑Fi, though many guests choose to leave it off." },
  { q: "What is your cancellation policy?", a: "Free cancellation up to 14 days before arrival. From 14 days to 72 hours before arrival we refund 50%, and within 72 hours there is no refund. See the cancellation policy for full details." },
]

export const STATS = [
  { value: 340, suffix: " m", label: "above the Mulshi valley" },
  { value: 27, suffix: "", label: "villas and suites only" },
  { value: 112, suffix: " acres", label: "of protected forest" },
  { value: 186, suffix: "", label: "bird species recorded" },
]

export const TEAM = [
  { name: "Aditi Deshmukh", role: "Founder and host", initials: "AD", color: "#2f4a3a", bio: "Grew up in Mulshi, spent 11 years in hotels across Europe, then came home to build Aranya." },
  { name: "Meenal Sawant", role: "Head chef", initials: "MS", color: "#9c4526", bio: "Cooks Konkan and Deshi food from three generations of family recipes and our own farm." },
  { name: "Ketan Gaikwad", role: "Naturalist", initials: "KG", color: "#5a6b8c", bio: "Has recorded 186 bird species on the property and leads every forest walk himself." },
  { name: "Rhea Pinto", role: "Spa director", initials: "RP", color: "#7a5c3e", bio: "Trained in Kerala ayurveda and designs every ritual around the season and the guest." },
]

export const NAV_LINKS = [
  { label: "Stays", to: "/stays" },
  { label: "Experiences", to: "/experiences" },
  { label: "Dining", to: "/dining" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)
