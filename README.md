# Aranya — luxury resort website (frontend demo)

A fully animated, multi-page website for **Aranya**, a fictional cliffside retreat in the Western Ghats. Frontend only: no backend, data is mock content and the browser's localStorage.

> Live demo: _add your Vercel link here_

## Highlights

- **One day at Aranya** — a pinned scroll story where the sky moves from dawn to day, dusk and night: the sun arcs and sets, the moon rises and stars appear.
- **Layered parallax hero** with code-drawn mountain ridges and drifting mist.
- **Horizontal villa gallery** driven by vertical scroll, image mask reveals, word-by-word tagline reveal, a self-drawing route map, count-up stats, magnetic buttons and a page-transition curtain.
- **Smooth scrolling** (Lenis synced with GSAP ScrollTrigger).
- **Real flows**: 4-step booking with live pricing (GST 18%), register and sign in, My account with bookings and cancellation, contact and table reservation forms with validation.
- **Accessible**: keyboard navigation, focus states, skip link, alt text, and every animation turns off with "reduce motion".

## Pages

Home · Stays · Villa detail · Book · Experiences · Dining · Gallery (lightbox) · About · Contact · Privacy / Terms / Cancellation policies · Login · Register · Forgot password · My account · 404

## Tech stack

| Area | Choice |
|---|---|
| Language | TypeScript (strict) |
| Framework / build | React 19 + Vite |
| UI components | shadcn/ui (Radix) + Tailwind CSS |
| Scroll animation | GSAP + ScrollTrigger + SplitText |
| Smooth scroll | Lenis |
| UI motion | motion (Framer Motion) |
| Routing | React Router (lazy-loaded pages) |
| Forms | React Hook Form + Zod |
| Dates | date-fns + shadcn Calendar |
| Icons | Phosphor |

## Structure

```
src/
  components/
    layout/     Header (floating glass nav), Footer, PageHero, RootLayout (curtain + smooth scroll)
    motion/     Reveal, SplitHeading, WordReveal, ParallaxImage, MaskImage, Marquee, CountUp, Magnetic
    ui/         shadcn components
  pages/        one folder per page
  data/site.ts  all content (villas, experiences, FAQ, team)
  state/        mock auth + bookings (localStorage)
  lib/gsap.ts   GSAP plugin setup and easing
public/images/  photography
```

## Run it

```bash
npm install
npm run dev
npm run build
```

## Notes

- Aranya, its guests, team and reviews are fictional. Accounts and bookings are stored only in your browser (passwords are not secured, demo only).
- Photos are CC0 / public domain from Openverse; credits are in `public/images/CREDITS.txt`.
