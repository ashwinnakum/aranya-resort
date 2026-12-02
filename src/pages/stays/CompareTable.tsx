import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/primitives"
import { formatINR, VILLAS, type Villa } from "@/data/site"

const ROWS: { label: string; cell: (v: Villa) => React.ReactNode }[] = [
  { label: "Price per night", cell: (v) => <span className="font-semibold tabular-nums">{formatINR(v.pricePerNight)}</span> },
  { label: "Size", cell: (v) => `${v.size} m²` },
  { label: "Guests", cell: (v) => `Up to ${v.guests}` },
  { label: "Beds", cell: (v) => v.beds },
  { label: "View", cell: (v) => v.view },
  { label: "Signature", cell: (v) => v.highlights[0] },
]

/** Side by side comparison. Scrolls inside its own box on small screens. */
export function CompareTable() {
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-3xl border bg-card">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">Comparison of all four stays</caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="p-6 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Compare
              </th>
              {VILLAS.map((v) => (
                <th key={v.slug} scope="col" className="p-6 align-bottom">
                  <Link
                    to={`/stays/${v.slug}`}
                    className="text-lg font-semibold underline-offset-4 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-clay hover:underline focus-visible:underline focus-visible:outline-none"
                  >
                    {v.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label} className="border-b transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-muted/50">
                <th scope="row" className="p-6 font-semibold text-muted-foreground">
                  {r.label}
                </th>
                {VILLAS.map((v) => (
                  <td key={v.slug} className="p-6 text-base">
                    {r.cell(v)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-6" />
              {VILLAS.map((v) => (
                <td key={v.slug} className="p-6">
                  <Button asChild className="h-10 rounded-full px-4 font-semibold active:scale-[0.98]">
                    <Link to={`/book?villa=${v.slug}`} aria-label={`Book ${v.name}`}>
                      Book
                    </Link>
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Reveal>
  )
}
