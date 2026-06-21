
# Afariwaa Royal Homes — Homepage Redesign Plan

A premium, light-themed, editorial real-estate landing page for **Afariwaa Royal Homes** (Ghanaian residential developer offering 2–5 bedroom homes + rentals). Built as the project's `/` route only — no other pages this round.

## Design direction

**Aesthetic:** Editorial luxury real-estate (think Aman Resorts × Norman Foster × The Modern House). Warm light theme — ivory/bone background, deep charcoal text, muted terracotta-clay accent, soft sage secondary. Generous whitespace, oversized serif display headlines, asymmetric grids, restrained gold-leaf detailing.

**Palette (light, premium, never changes):**
- Background: `#FAF7F2` (warm ivory)
- Surface: `#FFFFFF` / `#F1ECE3` (bone)
- Foreground: `#1C1A17` (deep charcoal)
- Muted: `#6B635A`
- Primary accent: `#A65A3B` (warm terracotta clay — earth/architecture)
- Secondary: `#5C6B5A` (muted sage)
- Detail: `#B8924B` (antique brass for hairlines/numerals)

**Typography (premium, uncommon, free via Google Fonts):**
- Display: **Fraunces** (variable serif, opsz 144, soft contrast) — for H1/H2 hero copy
- Sub-display: **Instrument Serif** (italic) — for accent lines, quote moments
- Body/UI: **Söhne-alternative → Geist** or **Inter Tight** at tight tracking — clean modern grotesque
- Numerals/eyebrow: **Fraunces** small caps with brass color
(No Inter/Poppins/Roboto in display roles.)

**Motion system:**
- Default entrance: blur-to-sharp + 12px translateY + opacity, 700ms cubic-bezier(0.22, 1, 0.36, 1), triggered via IntersectionObserver (custom hook, no extra deps)
- Accent entrance: Fraunces headlines split per-word, staggered 60ms
- Persistent: subtle parallax on hero video + section dividers, hairline draw-in
- Hover: image scale 1.03 over 900ms, brass underline grow on links

## Sections (12 high-converting, in order)

1. **Sticky transparent nav** — wordmark left, slim links, brass "Book a Viewing" pill right; turns ivory + shadow on scroll.
2. **Hero (video bg + overlay)** — full-viewport looping video of Ghanaian luxury home exteriors (Pexels/Coverr free stock), warm gradient overlay, oversized Fraunces headline ("Homes built for generations to come."), eyebrow "Royal Homes • Est. Ghana", dual CTA (Explore Houses / Book a Private Viewing), scroll-cue.
3. **Trust strip / marquee** — "Featured in" + accreditation logos (GREDA, Ghana Real Estate Developers Association, Bank of Ghana mortgage partners) as auto-scrolling marquee in muted grayscale.
4. **Brand promise / manifesto** — large editorial paragraph with split-word reveal; 3 pillars beneath (Craftsmanship • Community • Generational Value) each with hairline icon.
5. **Signature collection — house types** — asymmetric magazine grid of all 6 home types (2BR → 5BR storey), each card with hero image, price-from in brass numerals, sqm, beds/baths, hover-reveal floorplan teaser.
6. **Featured estate showcase** — full-bleed split-screen: large image left, sticky scroll-pinned copy right detailing flagship development (location, lot sizes, amenities, completion date).
7. **By the numbers** — 4 animated counters (Homes Delivered, Years Building, Communities, Family Referrals %) on bone background with brass numerals.
8. **Process / "Your journey home"** — 5-step vertical timeline (Discover → Visit → Customize → Finance → Move In) with scroll-progress brass line that draws as you scroll.
9. **Amenities & lifestyle** — bento grid (gated security, solar-ready, fiber-internet, clubhouse, schools nearby, 24/7 maintenance) — mixed image + text tiles.
10. **Client stories / testimonials** — editorial pull-quotes in Instrument Serif italic, owner photo + name + estate, 3-up carousel with manual + auto-advance.
11. **Press & awards** — quiet row of magazine logos (Forbes Africa, CNN Africa, Citi FM) + 2 award badges.
12. **Mortgage & financing partners** — bank logos + short copy "Pre-approved financing through Stanbic, Absa, Republic Bank, GCB" with "Check Eligibility" CTA.
13. **Location intelligence** — static premium map illustration of Greater Accra with pinned developments + travel times to airport/CBD/schools.
14. **FAQ** — 6 accordion items (ownership, payment plans, diaspora buyers, title deeds, customization, handover timeline).
15. **Final CTA / Book a private viewing** — dark-ivory band with Fraunces headline, name/email/phone form + WhatsApp button (Ghana market essential).
16. **Footer** — multi-column: navigation, house types, contact (Accra address, +233 number, email), newsletter, social, GREDA member badge, fine print.

## Technical approach

- **Stack:** existing TanStack Start template, Tailwind v4 via `src/styles.css`, shadcn primitives already present.
- **Project name:** update `.lovable/project.json` + `package.json` + root `<title>` to "Afariwaa Royal Homes".
- **Tokens:** rewrite `:root` block in `src/styles.css` with the palette above in `oklch()`, add `--font-display`, `--font-serif-italic`, `--font-sans` variables, register in `@theme inline`.
- **Fonts:** load Fraunces + Instrument Serif + Inter Tight via `<link>` tags in `src/routes/__root.tsx` head (per template rule — never `@import` remote URLs in `styles.css`).
- **Hero video:** use a free Coverr/Pexels MP4 of architectural/residential footage referenced by direct URL (no upload). Poster image fallback for SSR.
- **Images:** Unsplash free-license URLs for house exteriors, interiors, lifestyle, owner portraits, map illustration. No image generation.
- **Animation hook:** small `useReveal()` IntersectionObserver hook in `src/hooks/` → toggles a `.reveal-in` class; keyframes defined in `styles.css`. No new npm deps.
- **Counters:** rAF-based count-up triggered on intersect.
- **Components:** split into `src/components/home/` (Nav, Hero, TrustMarquee, Manifesto, Collection, Estate, Stats, Process, Amenities, Testimonials, Press, Financing, Map, FAQ, FinalCTA, Footer) — each a focused file.
- **Route:** rewrite `src/routes/index.tsx` to compose the sections, set proper SEO head (title "Afariwaa Royal Homes — Luxury Houses in Ghana", description, og:title/description, og:image using the hero poster).
- **SEO:** single H1 in hero, semantic `<section>`/`<header>`/`<footer>`, alt text on every image, lazy-loading on below-fold imagery, JSON-LD `RealEstateAgent` schema in the route head.
- **Responsive:** mobile-first, hero video swaps to poster image on `prefers-reduced-motion` and on narrow viewports for perf.
- **No backend** this round (no Cloud, no forms wiring — CTA form is presentational with mailto/WhatsApp link fallback).

## Out of scope (future rounds)
Inner pages (About, individual house types, Rentals, Contact), CMS, real form submission, booking calendar, multi-language.

Approve and I'll build it.
