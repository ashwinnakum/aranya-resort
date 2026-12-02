import { useState } from "react"
import { LayoutGroup, motion, useReducedMotion } from "motion/react"
import { Leaf } from "@phosphor-icons/react"
import { formatINR } from "@/data/site"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Reveal, SplitHeading } from "@/components/motion/primitives"

const FLUID = [0.32, 0.72, 0, 1] as const

interface Dish {
  name: string
  note: string
  price: number
  veg?: boolean
}

const MENUS: { id: string; label: string; hours: string; dishes: Dish[] }[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    hours: "7:00 am to 10:30 am · included with every stay",
    dishes: [
      { name: "Misal pav", note: "Sprouted matki in a fiery Kolhapuri kat, farsan, onion and a soft pav from our oven", price: 420, veg: true },
      { name: "Sabudana vada", note: "Crisp sago and peanut fritters with sweet curd and green chutney", price: 360, veg: true },
      { name: "Kanda pohe", note: "Flattened rice with onion, curry leaves, fresh coconut and a squeeze of lime", price: 310, veg: true },
      { name: "Thalipeeth", note: "Five grain flatbread cooked on a cast iron tava, white butter and thecha", price: 380, veg: true },
      { name: "Akuri on toast", note: "Parsi style spiced eggs on sourdough, with tomato kasundi", price: 440 },
      { name: "Ridge fruit bowl", note: "Whatever is ripe on the farm this week, with jaggery yogurt and toasted seeds", price: 290, veg: true },
    ],
  },
  {
    id: "thali",
    label: "Konkan thali",
    hours: "12:30 pm to 3:00 pm · served until it runs out",
    dishes: [
      { name: "Malvani fish thali", note: "Surmai fry, bangda curry, solkadhi, red rice and two bhakris", price: 1640 },
      { name: "Kombdi vade", note: "Malvani chicken curry with puffed vade made from rice and urad flour", price: 1480 },
      { name: "Bharli vangi", note: "Baby brinjal stuffed with peanut, sesame and goda masala, slow cooked over wood", price: 980, veg: true },
      { name: "Solkadhi", note: "Kokum and coconut milk, cooling and pink, with a hint of garlic", price: 180, veg: true },
      { name: "Varan bhaat", note: "Toor dal with turmeric, ghee and steamed Indrayani rice", price: 460, veg: true },
      { name: "Ukadiche modak", note: "Steamed rice dumplings filled with coconut and jaggery, served warm with ghee", price: 340, veg: true },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    hours: "7:00 pm to 10:30 pm · last orders at 10:00 pm",
    dishes: [
      { name: "Tambda rassa and pandhra rassa", note: "The fiery red and the gentle white Kolhapuri mutton broths, with jowar bhakri", price: 1720 },
      { name: "Kolambi masala", note: "Tiger prawns in a roasted coconut and teflam pepper gravy", price: 1890 },
      { name: "Patra", note: "Colocasia leaves rolled with gram flour and tamarind, steamed then crisped", price: 520, veg: true },
      { name: "Wood fire kombdi", note: "Half a farm chicken marinated in kokum and garlic, charred over mango wood", price: 1360 },
      { name: "Pithla bhakri", note: "Comforting gram flour curry with a jowar flatbread and raw onion", price: 610, veg: true },
      { name: "Puran poli", note: "Flatbread stuffed with chana dal and jaggery, a spoon of warm ghee on top", price: 380, veg: true },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    hours: "11:00 am to 11:30 pm · bar on the Ridge Terrace",
    dishes: [
      { name: "Kokum sherbet", note: "Our own kokum syrup with black salt and roasted cumin, over crushed ice", price: 240, veg: true },
      { name: "Aam panha", note: "Raw mango cooler with cardamom and saffron, made fresh each morning", price: 260, veg: true },
      { name: "Ridge masala chai", note: "Estate tea from 40 minutes away, simmered with ginger and lemongrass", price: 180, veg: true },
      { name: "Mulshi mule", note: "Vodka, kokum, ginger beer and a sprig of farm mint", price: 690, veg: true },
      { name: "Fireside old fashioned", note: "Indian single malt, jaggery syrup and a smoked cinnamon stick", price: 940, veg: true },
      { name: "Sula Rasa Shiraz", note: "From the Nashik valley, three hours north. By the glass", price: 820, veg: true },
    ],
  },
]

/** Menu tabs with a gliding underline and a soft stagger on every tab change. */
export function MenuTabs() {
  const [tab, setTab] = useState(MENUS[0].id)
  const reduce = useReducedMotion()

  return (
    <section aria-label="Menus" className="bg-mist">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-12 flex flex-col gap-4">
          <Reveal y={24}>
            <p className="text-xs font-semibold tracking-[0.3em] text-clay uppercase">Menus</p>
          </Reveal>
          <SplitHeading className="max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">
            Food that tastes like the place
          </SplitHeading>
        </div>

        <Tabs value={tab} onValueChange={setTab} className="gap-12">
          <LayoutGroup id="menu-tabs">
            <TabsList
              variant="line"
              className="h-auto! w-full max-w-full justify-start gap-2 overflow-x-auto rounded-none border-b border-foreground/10 p-0 [scrollbar-width:none]"
            >
              {MENUS.map((m) => (
                <TabsTrigger
                  key={m.id}
                  value={m.id}
                  className="relative h-12 flex-none px-4 text-base font-semibold after:hidden data-active:bg-transparent"
                >
                  {m.label}
                  {tab === m.id && (
                    <motion.span
                      layoutId="underline"
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-clay"
                      transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.1 }}
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </LayoutGroup>

          {MENUS.map((m) => (
            <TabsContent key={m.id} value={m.id} className="text-base">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.05 } } }}
                className="flex flex-col gap-8"
              >
                <motion.p
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }}
                  className="text-sm text-muted-foreground"
                >
                  {m.hours}
                </motion.p>
                <ul className="grid gap-x-16 md:grid-cols-2">
                  {m.dishes.map((d) => (
                    <motion.li
                      key={d.name}
                      variants={{
                        hidden: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(16px)", filter: "blur(6px)" },
                        show: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)", transition: { duration: 0.7, ease: FLUID } },
                      }}
                      className="group flex flex-col gap-2 border-b border-foreground/10 py-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                          {d.name}
                          {d.veg && (
                            <Leaf weight="fill" className="text-primary" aria-label="Vegetarian" role="img" />
                          )}
                        </h3>
                        <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-foreground/25" />
                        <span className="text-base font-semibold tabular-nums">{formatINR(d.price)}</span>
                      </div>
                      <p className="max-w-md text-base text-muted-foreground">{d.note}</p>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
        <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Leaf weight="fill" className="text-primary" aria-hidden /> Vegetarian. Prices include GST. Tell us about allergies and we will cook around them.
        </p>
      </div>
    </section>
  )
}
