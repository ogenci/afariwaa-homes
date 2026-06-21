import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode, type CSSProperties } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Minus,
  Plus,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  ShieldCheck,
  Wifi,
  Sun,
  Users,
  GraduationCap,
  Wrench,
  Quote,
  Star,
} from "lucide-react";
import { useReveal, useCountUp } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Afariwaa Royal Homes — Luxury Residences in Ghana" },
      {
        name: "description",
        content:
          "Heirloom-quality 2 to 5 bedroom homes across Greater Accra. Designed for the way Ghanaian families live, built for the generations who'll inherit them.",
      },
      { property: "og:title", content: "Afariwaa Royal Homes — Luxury Residences in Ghana" },
      {
        property: "og:description",
        content:
          "Heirloom-quality 2 to 5 bedroom homes across Greater Accra. Built for generations to come.",
      },
      {
        property: "og:image",
        content:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  }),
  component: Home,
});

/* ------------------------- shared bits ------------------------- */

function Reveal({
  children,
  delay = 0,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const { ref, inView } = useReveal();
  const Comp = As as any;
  return (
    <Comp
      ref={ref}
      className={`reveal ${inView ? "in" : ""} ${className}`}
      style={{ ["--reveal-delay" as any]: `${delay}ms` } as CSSProperties}
    >
      {children}
    </Comp>
  );
}

function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  const { ref, inView } = useReveal();
  return (
    <span ref={ref} className={`${inView ? "in" : ""} ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="word mr-[0.22em] last:mr-0">
          <span style={{ ["--word-delay" as any]: `${i * 70}ms` } as CSSProperties}>{w}</span>
        </span>
      ))}
    </span>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-[var(--brass)] font-medium">
      <span className="h-px w-8 bg-[var(--brass)]/60" />
      {children}
    </span>
  );
}

/* ------------------------- nav ------------------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--ivory)]/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <a href="#top" className="flex items-baseline gap-2">
          <span
            className={`font-display text-[22px] leading-none tracking-tight ${
              scrolled ? "text-[var(--ink)]" : "text-white"
            }`}
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60' }}
          >
            Afariwaa
          </span>
          <span
            className={`font-serif-italic text-[15px] italic ${
              scrolled ? "text-[var(--clay)]" : "text-[var(--brass)]"
            }`}
            style={{ fontFamily: "var(--font-serif-italic)" }}
          >
            Royal Homes
          </span>
        </a>
        <nav
          className={`hidden items-center gap-9 text-[13px] tracking-wide md:flex ${
            scrolled ? "text-[var(--ink)]/80" : "text-white/90"
          }`}
        >
          {[
            ["Collection", "#collection"],
            ["Estate", "#estate"],
            ["Process", "#process"],
            ["Stories", "#stories"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={label} href={href} className="story-link">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[12px] uppercase tracking-[0.22em] transition-all ${
            scrolled
              ? "border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)]"
              : "border-white/70 text-white hover:bg-white hover:text-[var(--ink)]"
          }`}
        >
          Book a viewing
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}

/* ------------------------- hero ------------------------- */

function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-[var(--ink)]">
      {/* Video bg */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      >
        <source
          src="https://videos.pexels.com/video-files/7578552/7578552-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)]/45 via-[var(--ink)]/30 to-[var(--ink)]/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,_color-mix(in_oklab,_var(--clay)_20%,_transparent),_transparent_60%)]" />

      {/* Top hairline */}
      <div className="absolute left-0 right-0 top-[88px] mx-auto hidden h-px max-w-[1400px] bg-white/15 md:block" />

      {/* Side meta */}
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 rotate-[-90deg] origin-left text-[10px] uppercase tracking-[0.5em] text-white/60 lg:block">
        Est. 1998 · Accra, Ghana
      </div>
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 origin-right text-[10px] uppercase tracking-[0.5em] text-white/60 lg:block">
        Volume 01 — Residences
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="max-w-5xl">
          <Reveal delay={150}>
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-white/80">
              <span className="h-px w-10 bg-[var(--brass)]" />
              Royal Homes · A Ghanaian House of Building
            </span>
          </Reveal>
          <h1
            className="mt-7 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.96] tracking-[-0.02em] text-white"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 80, "wght" 360' }}
          >
            <SplitWords text="Homes built for the" />
            <br />
            <span
              className="italic text-[var(--brass)]"
              style={{ fontFamily: "var(--font-serif-italic)", fontWeight: 400 }}
            >
              <SplitWords text="generations to come." />
            </span>
          </h1>
          <Reveal delay={500}>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/80">
              Twenty‑seven years of crafting heirloom residences across Greater Accra — designed
              for the way Ghanaian families actually live, and built to be inherited.
            </p>
          </Reveal>
          <Reveal delay={650}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--clay)] px-7 py-4 text-[12px] uppercase tracking-[0.24em] text-white transition-all hover:bg-[var(--clay)]/90 hover:shadow-[0_20px_60px_-15px_color-mix(in_oklab,var(--clay)_60%,transparent)]"
              >
                Explore the collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-[12px] uppercase tracking-[0.24em] text-white transition-all hover:bg-white hover:text-[var(--ink)]"
              >
                Book a private viewing
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <div className="cue mx-auto h-10 w-px bg-white/50" />
        <div className="mt-3 text-[10px] uppercase tracking-[0.4em] text-white/60">Scroll</div>
      </div>
    </section>
  );
}

/* ------------------------- trust marquee ------------------------- */

function TrustMarquee() {
  const items = [
    "GREDA · Member 1998",
    "Bank of Ghana · Mortgage Partner",
    "Forbes Africa",
    "CNN Africa",
    "Citi FM Property",
    "African Property Awards 2023",
    "Joy News",
    "Stanbic Bank · Financing",
    "Republic Bank · Financing",
    "Architectural Digest MEA",
  ];
  return (
    <section className="border-y border-border/60 bg-[var(--bone)] py-6">
      <div className="overflow-hidden">
        <div className="marquee-track flex w-[200%] items-center gap-16">
          {[...items, ...items].map((it, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-[11px] uppercase tracking-[0.32em] text-[var(--ink)]/55"
            >
              {it}
              <span className="ml-16 text-[var(--brass)]/40">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- manifesto ------------------------- */

function Manifesto() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-40">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>The House</Eyebrow>
            <p className="mt-6 font-serif-italic text-[22px] italic leading-snug text-[var(--ink)]/70" style={{ fontFamily: "var(--font-serif-italic)" }}>
              "A home is the longest object a family ever owns."
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <h2
            className="font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.05] tracking-[-0.02em] text-[var(--ink)]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
          >
            <SplitWords text="We don't build houses to be sold." />{" "}
            <span
              className="italic text-[var(--clay)]"
              style={{ fontFamily: "var(--font-serif-italic)" }}
            >
              We build them to be lived in,
            </span>{" "}
            <SplitWords text="passed on, and remembered." />
          </h2>
          <Reveal delay={400}>
            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              {[
                { n: "01", t: "Craftsmanship", d: "Hand-laid stone, tropical hardwoods, and details that age into the wall." },
                { n: "02", t: "Community", d: "Walkable estates, shared greens, and neighbours who become family." },
                { n: "03", t: "Heritage", d: "Built to outlive the mortgage — and the generation that signed it." },
              ].map((p) => (
                <div key={p.n} className="border-t border-border pt-6">
                  <div className="font-display text-[14px] text-[var(--brass)]">{p.n}</div>
                  <div className="mt-2 font-display text-[22px] tracking-tight text-[var(--ink)]">
                    {p.t}
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink)]/65">{p.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- collection ------------------------- */

const houses = [
  {
    name: "The Adwoa",
    type: "2 Bedroom",
    price: "₵ 685,000",
    sqm: "118 m²",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
    feature: "Courtyard living",
  },
  {
    name: "The Akosua",
    type: "3 Bedroom Semi-Detached",
    price: "₵ 920,000",
    sqm: "164 m²",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80",
    feature: "Shared lawn frontage",
  },
  {
    name: "The Ama",
    type: "3 Bedroom Detached",
    price: "₵ 1,180,000",
    sqm: "192 m²",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    feature: "Private garden",
  },
  {
    name: "The Yaa",
    type: "4 Bedroom Detached",
    price: "₵ 1,650,000",
    sqm: "248 m²",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    feature: "Double-height foyer",
  },
  {
    name: "The Afua",
    type: "4 Bedroom + Boys Quarters",
    price: "₵ 1,890,000",
    sqm: "276 m²",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
    feature: "Staff annex included",
  },
  {
    name: "The Akua Royale",
    type: "5 Bedroom Storey",
    price: "₵ 2,450,000",
    sqm: "340 m²",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
    feature: "Rooftop terrace",
  },
];

function Collection() {
  return (
    <section id="collection" className="bg-[var(--bone)]/60 py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <Eyebrow>The Collection · 2025</Eyebrow>
            </Reveal>
            <Reveal delay={120}>
              <h2
                className="mt-5 font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
              >
                Six homes.{" "}
                <span
                  className="italic text-[var(--clay)]"
                  style={{ fontFamily: "var(--font-serif-italic)" }}
                >
                  One philosophy.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-[14px] leading-relaxed text-[var(--ink)]/65">
              Every floorplan begins with a real Ghanaian family's morning — and ends with the
              veranda where they'll grow old.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {houses.map((h, i) => (
            <Reveal key={h.name} delay={i * 90}>
              <article className="group">
                <div className="media relative aspect-[4/5] overflow-hidden bg-[var(--ink)]/5">
                  <img
                    src={h.img}
                    alt={`${h.name} — ${h.type}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--ink)]/55 via-transparent to-transparent opacity-90" />
                  <div className="absolute left-5 top-5 rounded-full bg-[var(--ivory)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]">
                    {h.type}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <div
                        className="font-display text-[26px] leading-none tracking-tight"
                        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 80' }}
                      >
                        {h.name}
                      </div>
                      <div className="mt-2 text-[11px] uppercase tracking-[0.28em] text-white/80">
                        {h.feature} · {h.sqm}
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 translate-y-1 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--ink)]/55">
                    From
                  </span>
                  <span
                    className="font-display text-[20px] tracking-tight text-[var(--brass)]"
                    style={{ fontVariationSettings: '"opsz" 144, "wght" 500' }}
                  >
                    {h.price}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- featured estate ------------------------- */

function Estate() {
  return (
    <section id="estate" className="relative overflow-hidden py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-7">
          <div className="media relative aspect-[4/5] overflow-hidden lg:aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80"
              alt="Afariwaa Estate, East Legon Hills"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-[var(--ink)]/55">
            <span>Fig. 01 — East Legon Hills, Phase IV</span>
            <span>2025 — 2027</span>
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <Eyebrow>Flagship Estate</Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h3
              className="mt-6 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.04] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
            >
              The Aseda Gardens —{" "}
              <span
                className="italic text-[var(--clay)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                a quiet quarter of Accra,
              </span>{" "}
              held for those who arrive early.
            </h3>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-8 text-[15px] leading-relaxed text-[var(--ink)]/70">
              Forty-eight residences across nineteen tropical acres. Walkable to schools,
              twelve minutes from Kotoka. Solar-ready, fibre-laid, and gated behind a single
              hand-finished portico.
            </p>
          </Reveal>
          <Reveal delay={350}>
            <dl className="mt-10 grid grid-cols-2 gap-y-6 border-t border-border pt-8 text-[13px]">
              {[
                ["Location", "East Legon Hills"],
                ["Residences", "48 across 19 acres"],
                ["Lot sizes", "from 480 m²"],
                ["Phase IV release", "12 homes"],
                ["Completion", "Q2 2027"],
                ["Reservations", "Open · 30% taken"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]/45">
                    {k}
                  </dt>
                  <dd
                    className="mt-2 font-display text-[18px] tracking-tight text-[var(--ink)]"
                    style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                  >
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={450}>
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.28em] text-[var(--ink)]"
            >
              <span className="story-link">Request the Estate dossier</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- stats ------------------------- */

function Stat({ end, suffix = "", label, sub }: { end: number; suffix?: string; label: string; sub?: string }) {
  const { ref, inView } = useReveal();
  const v = useCountUp(end, inView);
  return (
    <div ref={ref} className="border-l border-border pl-8">
      <div
        className="font-display text-[clamp(3rem,5vw,5rem)] leading-none tracking-[-0.03em] text-[var(--brass)]"
        style={{ fontVariationSettings: '"opsz" 144, "wght" 380' }}
      >
        {v.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-4 text-[12px] uppercase tracking-[0.28em] text-[var(--ink)]">{label}</div>
      {sub && <div className="mt-1 text-[12px] text-[var(--ink)]/55">{sub}</div>}
    </div>
  );
}

function Stats() {
  return (
    <section className="bg-[var(--ink)] py-28 text-[var(--ivory)] lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow>By the Numbers</Eyebrow>
        </Reveal>
        <Reveal delay={120}>
          <h3
            className="mt-5 max-w-3xl font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[var(--ivory)]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
          >
            Twenty-seven years of being chosen{" "}
            <span
              className="italic text-[var(--brass)]"
              style={{ fontFamily: "var(--font-serif-italic)" }}
            >
              by Ghana's most discerning families.
            </span>
          </h3>
        </Reveal>
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Stat end={1240} label="Homes delivered" sub="across Greater Accra" />
          <Stat end={27} label="Years building" sub="Established 1998" />
          <Stat end={11} label="Estates completed" sub="three under construction" />
          <Stat end={84} suffix="%" label="Family referrals" sub="repeat & word-of-mouth" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------- process ------------------------- */

function Process() {
  const steps = [
    { t: "Discover", d: "An hour with our atelier — your family, your land, your decade ahead.", k: "01" },
    { t: "Visit", d: "Walk a completed home. Sit on the veranda. Listen to how it sounds.", k: "02" },
    { t: "Customize", d: "Refine finishes, kitchens, room counts. Built around your rituals.", k: "03" },
    { t: "Finance", d: "Pre-approval with our six bank partners — diaspora-friendly.", k: "04" },
    { t: "Move in", d: "Keys, a five-year structural warranty, and a neighbour bearing jollof.", k: "05" },
  ];
  return (
    <section id="process" className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-40">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>Your Journey Home</Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h3
              className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
            >
              Five quiet steps,{" "}
              <span
                className="italic text-[var(--clay)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                no surprises.
              </span>
            </h3>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-6 text-[14px] leading-relaxed text-[var(--ink)]/65">
              A process built in 1998 and refined over twelve hundred families. We move at the
              pace of the most important decision your household will make this decade.
            </p>
          </Reveal>
        </div>
        <ol className="relative lg:col-span-8">
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
          {steps.map((s, i) => (
            <Reveal key={s.k} delay={i * 100}>
              <li className="relative grid grid-cols-[40px_1fr] gap-6 py-7">
                <div className="relative">
                  <div className="absolute left-0 top-1 h-9 w-9 rounded-full border border-[var(--brass)] bg-[var(--ivory)] flex items-center justify-center font-display text-[12px] text-[var(--brass)]">
                    {s.k}
                  </div>
                </div>
                <div className="border-b border-border pb-6">
                  <div
                    className="font-display text-[26px] tracking-tight text-[var(--ink)]"
                    style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                  >
                    {s.t}
                  </div>
                  <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[var(--ink)]/65">
                    {s.d}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------- amenities ------------------------- */

function Amenities() {
  const items = [
    { i: ShieldCheck, t: "24/7 gated security", d: "Manned perimeters, biometric access at every estate." },
    { i: Sun, t: "Solar-ready roofs", d: "Pre-wired inverter bays. Off-grid the day you move in." },
    { i: Wifi, t: "Fibre to every home", d: "Symmetric 1Gbps laid before the lawn." },
    { i: Users, t: "Clubhouse & pool", d: "Children's pool, gym, library, weekend market." },
    { i: GraduationCap, t: "Schools nearby", d: "Lincoln, Galaxy, Ghana International — minutes away." },
    { i: Wrench, t: "Lifetime maintenance", d: "Our crew, your speed-dial. Forever." },
  ];
  return (
    <section className="bg-[var(--bone)]/60 py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <Eyebrow>Lifestyle · Amenities</Eyebrow>
            </Reveal>
            <Reveal delay={120}>
              <h3
                className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
              >
                The home is one room.{" "}
                <span
                  className="italic text-[var(--clay)]"
                  style={{ fontFamily: "var(--font-serif-italic)" }}
                >
                  The neighbourhood is the rest.
                </span>
              </h3>
            </Reveal>
          </div>
        </div>
        <div className="mt-16 grid auto-rows-[minmax(220px,auto)] gap-6 md:grid-cols-3">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="media relative h-full min-h-[460px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571055107559-3e67626fa8be?auto=format&fit=crop&w=1600&q=80"
                alt="Clubhouse pool"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--ink)]/70 to-transparent p-8">
                <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--brass)]">
                  Aseda Clubhouse
                </div>
                <div
                  className="mt-3 max-w-md font-display text-[28px] leading-tight text-white"
                  style={{ fontVariationSettings: '"opsz" 144, "wght" 380' }}
                >
                  Saturdays here look like the holidays you used to plan.
                </div>
              </div>
            </div>
          </Reveal>
          {items.map((it, idx) => (
            <Reveal key={it.t} delay={idx * 60}>
              <div className="flex h-full flex-col justify-between bg-[var(--ivory)] p-7">
                <it.i className="h-6 w-6 text-[var(--clay)]" strokeWidth={1.25} />
                <div>
                  <div
                    className="font-display text-[20px] tracking-tight text-[var(--ink)]"
                    style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                  >
                    {it.t}
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink)]/65">{it.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- testimonials ------------------------- */

const testimonials = [
  {
    q: "We looked at every developer in Accra. Afariwaa was the only one who asked how my mother takes her tea before showing us a kitchen.",
    n: "Akua Mensah-Boateng",
    r: "Owner · The Yaa, East Legon Hills",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    q: "Three years in, the walls have settled into their colour. The house feels older than the mortgage — in the best way.",
    n: "Kwame Asante",
    r: "Owner · The Akua Royale",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    q: "I'm in London. They sent me a courier with the title deeds, hardwood samples, and a tin of shortbread. That's the brand.",
    n: "Dr. Efua Owusu",
    r: "Diaspora owner · Aseda Gardens",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];
  return (
    <section id="stories" className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-40">
      <Reveal>
        <Eyebrow>Owner Stories</Eyebrow>
      </Reveal>
      <div className="mt-10 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Quote className="h-10 w-10 text-[var(--brass)]" strokeWidth={1} />
          <blockquote
            key={t.q}
            className="mt-6 font-serif-italic text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-[1.2] tracking-[-0.01em] text-[var(--ink)] animate-[fade-in_0.7s_ease-out]"
            style={{ fontFamily: "var(--font-serif-italic)" }}
          >
            "{t.q}"
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <img
              src={t.img}
              alt={t.n}
              className="h-14 w-14 rounded-full object-cover ring-1 ring-border"
              loading="lazy"
            />
            <div>
              <div
                className="font-display text-[18px] text-[var(--ink)]"
                style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
              >
                {t.n}
              </div>
              <div className="text-[12px] uppercase tracking-[0.24em] text-[var(--ink)]/55">
                {t.r}
              </div>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-3">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                className={`h-px transition-all ${
                  k === i ? "w-12 bg-[var(--clay)]" : "w-6 bg-border hover:bg-[var(--ink)]/40"
                }`}
                aria-label={`Story ${k + 1}`}
              />
            ))}
          </div>
        </div>
        <Reveal className="lg:col-span-4">
          <div className="rounded-sm border border-border bg-[var(--ivory)] p-8">
            <div className="flex items-center gap-1 text-[var(--brass)]">
              {[...Array(5)].map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-[var(--brass)]" strokeWidth={0} />
              ))}
            </div>
            <div
              className="mt-5 font-display text-[42px] leading-none tracking-tight text-[var(--ink)]"
              style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
            >
              4.96 / 5
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[var(--ink)]/65">
              Average rating across 312 verified owners, surveyed annually since 2014.
            </p>
            <div className="mt-6 border-t border-border pt-6 text-[11px] uppercase tracking-[0.28em] text-[var(--ink)]/55">
              Independent · GREDA audited
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------- press ------------------------- */

function Press() {
  const press = [
    "Forbes Africa",
    "CNN Africa",
    "Architectural Digest",
    "Citi FM",
    "Joy News",
    "The Africa Report",
  ];
  return (
    <section className="border-y border-border bg-[var(--ivory)] py-14">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <div className="text-center text-[10px] uppercase tracking-[0.4em] text-[var(--ink)]/45">
            As seen in
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
            {press.map((p) => (
              <span
                key={p}
                className="font-display text-[18px] tracking-[-0.01em] text-[var(--ink)]/55"
                style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------- financing ------------------------- */

function Financing() {
  const banks = ["Stanbic Bank", "Absa", "Republic Bank", "GCB Bank", "Ecobank", "Fidelity"];
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Financing</Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h3
              className="mt-5 font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
            >
              Pre-approved mortgages with{" "}
              <span
                className="italic text-[var(--clay)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                six of Ghana's most trusted
              </span>{" "}
              banks.
            </h3>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-[var(--ink)]/65">
              From 15-year fixed to diaspora dollar facilities. Our finance desk does the paperwork,
              you choose the rate.
            </p>
          </Reveal>
          <Reveal delay={350}>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 text-[12px] uppercase tracking-[0.24em] text-[var(--ivory)] transition-all hover:bg-[var(--clay)]"
            >
              Check eligibility <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={200}>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
            {banks.map((b) => (
              <div
                key={b}
                className="flex h-32 items-center justify-center bg-[var(--ivory)] px-6 transition-colors hover:bg-[var(--bone)]"
              >
                <span
                  className="text-center font-display text-[18px] tracking-tight text-[var(--ink)]/70"
                  style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                >
                  {b}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------- locations ------------------------- */

function Locations() {
  const sites = [
    { n: "Aseda Gardens", a: "East Legon Hills", t: "12 min · Airport" },
    { n: "Royal Manet", a: "Cantonments", t: "8 min · CBD" },
    { n: "Adwoa Greens", a: "Adjiringanor", t: "10 min · Schools" },
    { n: "The Veranda", a: "Trasacco Estate", t: "14 min · Airport" },
    { n: "Akosua Court", a: "Spintex", t: "6 min · Beach" },
  ];
  return (
    <section className="bg-[var(--ink)] py-28 text-[var(--ivory)] lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Where We Build</Eyebrow>
            </Reveal>
            <Reveal delay={120}>
              <h3
                className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ivory)]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
              >
                Five quiet corners of{" "}
                <span
                  className="italic text-[var(--brass)]"
                  style={{ fontFamily: "var(--font-serif-italic)" }}
                >
                  Greater Accra.
                </span>
              </h3>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <div className="media relative aspect-[16/10] overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1600&q=80"
                  alt="Map of Greater Accra"
                  className="h-full w-full object-cover opacity-70 grayscale"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--ink)]/40 to-[var(--ink)]/80" />
                {[
                  { x: 30, y: 50 },
                  { x: 55, y: 38 },
                  { x: 68, y: 60 },
                  { x: 45, y: 72 },
                  { x: 78, y: 48 },
                ].map((p, idx) => (
                  <div
                    key={idx}
                    className="drift absolute"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${idx * 0.4}s` }}
                  >
                    <div className="relative">
                      <div className="absolute -inset-3 rounded-full bg-[var(--brass)]/20 blur-md" />
                      <div className="relative h-3 w-3 rounded-full bg-[var(--brass)] ring-2 ring-[var(--ivory)]" />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
              {sites.map((s, i) => (
                <Reveal key={s.n} delay={i * 80}>
                  <div className="border-t border-white/15 pt-4">
                    <div
                      className="font-display text-[18px] tracking-tight text-[var(--ivory)]"
                      style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                    >
                      {s.n}
                    </div>
                    <div className="mt-1 text-[12px] text-[var(--ivory)]/55">{s.a}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[var(--brass)]">
                      {s.t}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- faq ------------------------- */

const faqs = [
  {
    q: "Can diaspora buyers purchase remotely?",
    a: "Yes. Eighty-two of our owners closed without ever flying in. We offer hardwood-sample courier kits, live virtual walkthroughs, and a fully-bonded power-of-attorney process with our solicitor.",
  },
  {
    q: "What payment plans do you offer?",
    a: "From a 20% deposit with 36 monthly installments, to outright purchase, to mortgages through our six bank partners. Diaspora buyers can also pay in USD or GBP.",
  },
  {
    q: "How long does construction take?",
    a: "From ground-break to handover: 11 months for our 2–3 bedroom homes, 16 months for 4–5 bedroom residences. We update you fortnightly with timestamped site photos.",
  },
  {
    q: "Are the title deeds clean?",
    a: "Every Afariwaa estate is built on land with registered Land Title Certificates — fully searched at the Lands Commission. We provide indemnity on title.",
  },
  {
    q: "How much customization is allowed?",
    a: "Substantial. Kitchen layouts, finish palettes, en-suite configurations, and roofline are all up for conversation — anything that preserves the structural envelope.",
  },
  {
    q: "What happens after handover?",
    a: "A five-year structural warranty, a two-year fit-out warranty, and an in-house maintenance line you'll have for life. Around 84% of our owners refer the next one.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-40">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>Frequently Asked</Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h3
              className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
            >
              The questions{" "}
              <span
                className="italic text-[var(--clay)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                everyone asks.
              </span>
            </h3>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-[var(--ink)]/65">
              And a quiet number we don't get asked enough — the answers are the same either way.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-border">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-border">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:text-[var(--clay)]"
                  >
                    <span
                      className="font-display text-[clamp(1.1rem,1.6vw,1.4rem)] tracking-tight text-[var(--ink)]"
                      style={{ fontVariationSettings: '"opsz" 144, "wght" 420' }}
                    >
                      {f.q}
                    </span>
                    <span className="mt-1 shrink-0">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-[var(--clay)]" strokeWidth={1.5} />
                      ) : (
                        <Plus className="h-5 w-5 text-[var(--ink)]/55" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                  <div
                    className="grid overflow-hidden transition-all duration-500"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="min-h-0">
                      <p className="max-w-2xl pb-7 text-[14px] leading-relaxed text-[var(--ink)]/70">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- final cta ------------------------- */

function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--bone)] py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,_color-mix(in_oklab,_var(--clay)_12%,_transparent),_transparent_60%)]" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Book a Private Viewing</Eyebrow>
            </Reveal>
            <h3
              className="mt-6 font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70, "wght" 380' }}
            >
              <SplitWords text="Come and walk a home" />
              <br />
              <span
                className="italic text-[var(--clay)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                <SplitWords text="before you buy one." />
              </span>
            </h3>
            <Reveal delay={400}>
              <p className="mt-8 max-w-md text-[15px] leading-relaxed text-[var(--ink)]/70">
                Saturday viewings are private and unhurried. Bring your partner, your parents,
                your shoes off. We'll pour something cold.
              </p>
            </Reveal>
            <Reveal delay={500}>
              <div className="mt-10 space-y-4 text-[14px] text-[var(--ink)]/75">
                <a href="tel:+233302000000" className="flex items-center gap-3 story-link w-fit">
                  <Phone className="h-4 w-4 text-[var(--clay)]" /> +233 (0) 302 000 000
                </a>
                <a href="mailto:hello@afariwaa.com" className="flex items-center gap-3 story-link w-fit">
                  <Mail className="h-4 w-4 text-[var(--clay)]" /> hello@afariwaa.com
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[var(--clay)]" /> No. 4 Royal Lane, East Legon, Accra
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-6" delay={250}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget as HTMLFormElement);
                const subject = encodeURIComponent("Private viewing request — Afariwaa");
                const body = encodeURIComponent(
                  `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get(
                    "phone",
                  )}\nInterest: ${data.get("interest")}\n\nMessage:\n${data.get("message") ?? ""}`,
                );
                window.location.href = `mailto:hello@afariwaa.com?subject=${subject}&body=${body}`;
              }}
              className="grid gap-5 rounded-sm border border-border bg-[var(--ivory)] p-8 lg:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
              </div>
              <Field label="Email" name="email" type="email" required />
              <div className="grid gap-2">
                <label className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]/55">
                  Home of interest
                </label>
                <select
                  name="interest"
                  className="border-b border-border bg-transparent py-3 font-display text-[16px] tracking-tight outline-none focus:border-[var(--clay)]"
                  style={{ fontVariationSettings: '"opsz" 144, "wght" 400' }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a residence —
                  </option>
                  {houses.map((h) => (
                    <option key={h.name}>{`${h.name} · ${h.type}`}</option>
                  ))}
                  <option>Aseda Gardens (Estate)</option>
                  <option>Still exploring</option>
                </select>
              </div>
              <Field label="Message (optional)" name="message" textarea />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="https://wa.me/233302000000"
                  className="text-[12px] uppercase tracking-[0.24em] text-[var(--ink)]/65 story-link"
                >
                  or message on WhatsApp →
                </a>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--clay)] px-7 py-4 text-[12px] uppercase tracking-[0.24em] text-white transition-all hover:bg-[var(--ink)]"
                >
                  Request viewing
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <label className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]/55">{label}</label>
      {textarea ? (
        <textarea
          name={name}
          rows={3}
          className="resize-none border-b border-border bg-transparent py-3 font-display text-[16px] tracking-tight outline-none focus:border-[var(--clay)]"
          style={{ fontVariationSettings: '"opsz" 144, "wght" 400' }}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          className="border-b border-border bg-transparent py-3 font-display text-[16px] tracking-tight outline-none focus:border-[var(--clay)]"
          style={{ fontVariationSettings: '"opsz" 144, "wght" 400' }}
        />
      )}
    </div>
  );
}

/* ------------------------- footer ------------------------- */

function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--ivory)]">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-2">
              <span
                className="font-display text-[28px] tracking-tight"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60' }}
              >
                Afariwaa
              </span>
              <span
                className="font-serif-italic text-[18px] italic text-[var(--brass)]"
                style={{ fontFamily: "var(--font-serif-italic)" }}
              >
                Royal Homes
              </span>
            </div>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-[var(--ivory)]/65">
              A Ghanaian house of building. Heirloom residences across Greater Accra since 1998.
            </p>
            <form className="mt-8 flex max-w-sm items-center gap-3 border-b border-white/20 pb-3">
              <input
                placeholder="Your email — for the quarterly dispatch"
                className="flex-1 bg-transparent text-[13px] text-[var(--ivory)] placeholder:text-[var(--ivory)]/40 outline-none"
              />
              <button className="text-[11px] uppercase tracking-[0.24em] text-[var(--brass)] hover:text-[var(--ivory)]">
                Subscribe →
              </button>
            </form>
          </div>
          <FootCol
            title="Visit"
            items={["Collection", "Estate", "Process", "Stories", "Contact"]}
          />
          <FootCol
            title="Residences"
            items={["2 Bedroom", "3 Bed Semi-Detached", "3 Bed Detached", "4 Bed Detached", "5 Bed Storey", "Rentals"]}
          />
          <FootCol
            title="Office"
            items={[
              "No. 4 Royal Lane",
              "East Legon, Accra",
              "Ghana",
              "+233 302 000 000",
              "hello@afariwaa.com",
            ]}
          />
        </div>
        <div className="hairline mt-16" />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 text-[11px] uppercase tracking-[0.28em] text-[var(--ivory)]/45">
          <div>© {new Date().getFullYear()} Afariwaa Royal Homes · GREDA Member 1998</div>
          <div className="flex items-center gap-5 text-[var(--ivory)]/65">
            <a href="#" aria-label="Instagram" className="hover:text-[var(--brass)]">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-[var(--brass)]">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-[var(--brass)]">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="story-link">Privacy</a>
            <a href="#" className="story-link">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="lg:col-span-2 lg:col-start-auto">
      <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--brass)]">{title}</div>
      <ul className="mt-5 space-y-3 text-[13px] text-[var(--ivory)]/70">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="story-link">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------- page ------------------------- */

function Home() {
  return (
    <main className="bg-[var(--ivory)] text-[var(--ink)]">
      <Nav />
      <Hero />
      <TrustMarquee />
      <Manifesto />
      <Collection />
      <Estate />
      <Stats />
      <Process />
      <Amenities />
      <Testimonials />
      <Press />
      <Financing />
      <Locations />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
