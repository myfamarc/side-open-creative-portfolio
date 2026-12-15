import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Phone, Send, Sparkles } from "lucide-react";
import logoWhite from "@/assets/famarc_logo_white.png.asset.json";
import logoSquare from "@/assets/famarc_logo_square.png.asset.json";
import heroImg from "@/assets/shoot_hero.jpg.asset.json";
import fashionImg from "@/assets/shoot_fashion.jpg.asset.json";
import productImg from "@/assets/shoot_product.jpg.asset.json";
import locationImg from "@/assets/shoot_location.jpg.asset.json";
import { buildWhatsAppLink, PHONES } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FAMARC — Creative Ideas. Powerful Execution." },
      { name: "description", content: "Branding, video production, social content, Meta ads and websites for modern businesses." },
      { property: "og:title", content: "FAMARC — Creative & Digital Growth Agency" },
      { property: "og:description", content: "Branding, shoots, social, Meta ads and web — under one roof." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { n: "01", title: "Branding & Design", blurb: "Identities that make your business instantly recognisable.", items: ["Logo Design & Brand Identity", "Graphic Design"] },
  { n: "02", title: "Video & Shoots", blurb: "On-location photography, commercials and edits that sell.", items: ["Video Editing", "Commercial Video Production", "On-Location Photography & Videography", "Promotional Video Advertisements", "Product Photography & Videos"] },
  { n: "03", title: "Social & Content", blurb: "Consistent, scroll-stopping content that keeps you top of mind.", items: ["Social Media Management", "Instagram Reels & Content Creation"] },
  { n: "04", title: "Meta Ads", blurb: "Campaigns that put your offer in front of the right people.", items: ["Meta Ads & Paid Advertising", "Facebook & Instagram Campaign Management", "Digital Marketing Strategy"] },
  { n: "05", title: "Web", blurb: "Fast, modern websites and landing pages that convert.", items: ["Website Development", "Landing Page Development"] },
];
const NEEDS = SERVICES.flatMap((s) => s.items);
const ADS = ["Facebook Ads", "Instagram Ads", "Lead Generation Campaigns", "Business Promotion Campaigns", "Audience Research", "Campaign Strategy", "Creative Development for Ads", "Ad Performance Monitoring", "Campaign Optimisation"];

function Index() {
  const [open, setOpen] = useState(0);
  return (
    <main className="overflow-x-hidden bg-background font-sans text-foreground">
      {/* HERO */}
      <section className="relative isolate bg-ink text-ink-foreground">
        <div className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-primary/50 blur-[140px]" />
        <div className="absolute -bottom-60 left-1/4 -z-10 size-[30rem] rounded-full bg-primary-glow/20 blur-[120px]" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <img src={logoWhite.url} alt="FAMARC" className="h-5 w-auto" />
          <nav className="hidden gap-8 text-sm text-ink-foreground/70 md:flex">
            <a href="#services" className="hover:text-ink-foreground">Services</a>
            <a href="#work" className="hover:text-ink-foreground">Shoots</a>
            <a href="#ads" className="hover:text-ink-foreground">Meta Ads</a>
          </nav>
          <a href="#start" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition hover:scale-105">Start a project</a>
        </header>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-10 lg:grid-cols-[1.3fr_1fr] lg:pt-20">
          <div>
            <p className="eyebrow text-primary-glow">Creative & Digital Growth Agency</p>
            <h1 className="mt-6 font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
              Creative<br />Ideas.<br />
              <span className="text-outline text-primary-glow">Powerful</span><br />
              Execution<span className="text-accent">.</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg text-ink-foreground/70">From branding and content creation to commercial shoots and performance marketing — we help businesses build, communicate and grow.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#start" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-[0_10px_40px_-10px] shadow-primary transition hover:bg-primary-glow">Start your project <ArrowUpRight className="size-4 transition group-hover:rotate-45" /></a>
              <a href="#work" className="inline-flex items-center rounded-full border border-ink-foreground/25 px-7 py-4 font-semibold hover:bg-ink-foreground/10">See our work</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-brand" />
            <div className="relative overflow-hidden rounded-[2rem]">
              <img src={heroImg.url} alt="Cinema camera on set" fetchPriority="high" className="aspect-[3/4] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent p-6 pt-24">
                <p className="eyebrow text-accent">Brand · Shoot · Social · Ads · Web</p>
                <p className="mt-2 font-display text-xl font-bold">A creative & digital growth agency for modern businesses.</p>
              </div>
            </div>
            <div className="absolute -left-6 top-10 hidden rotate-[-8deg] rounded-2xl bg-accent px-4 py-3 font-display text-sm font-bold text-accent-foreground shadow-xl sm:block">
              <Sparkles className="mb-1 size-4" /> All-in-one studio
            </div>
          </div>
        </div>
        <div className="border-y border-ink-foreground/10 bg-primary py-4">
          <div className="flex w-max animate-marquee gap-10 font-display text-2xl font-bold uppercase">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10" aria-hidden={k === 1}>
                {["Build your brand", "Create your content", "Shoot your ads", "Manage your social", "Run your Meta campaigns", "Build your website"].map((t) => (
                  <span key={t} className="flex items-center gap-10 whitespace-nowrap">{t}<span className="text-accent">✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-primary">Services</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Everything your brand needs, <span className="text-primary">under one roof.</span></h2>
          </div>
          <p className="text-muted-foreground lg:max-w-md lg:justify-self-end">Every project is scoped to your goals, so pricing is shared on enquiry. Tap a service to see what's included.</p>
        </div>
        <div className="mt-14 divide-y divide-border border-y border-border">
          {SERVICES.map((s, i) => {
            const active = open === i;
            return (
              <div key={s.n}>
                <button onClick={() => setOpen(active ? -1 : i)} aria-expanded={active} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 py-7 text-left">
                  <span className="font-mono text-sm text-muted-foreground">{s.n}</span>
                  <span className={`font-display text-2xl font-bold transition sm:text-4xl ${active ? "text-primary" : "group-hover:translate-x-2"}`}>{s.title}</span>
                  <span className={`grid size-12 place-items-center rounded-full border border-border transition ${active ? "rotate-45 bg-primary text-primary-foreground" : "group-hover:bg-secondary"}`}><ArrowUpRight className="size-5" /></span>
                </button>
                {active && (
                  <div className="grid gap-6 pb-10 sm:pl-14 md:grid-cols-[1fr_1.4fr]">
                    <div className="rounded-3xl bg-brand p-8 text-primary-foreground">
                      <p className="text-lg">{s.blurb}</p>
                      <a href="#start" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">Enquire about this <ArrowUpRight className="size-4" /></a>
                    </div>
                    <ul className="flex flex-wrap content-start gap-2">
                      {s.items.map((it) => <li key={it} className="rounded-full border border-border bg-card px-4 py-2 text-sm">{it}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SHOOTS */}
      <section id="work" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-primary">Commercial photography & video shoots</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">We bring the camera <span className="text-primary">to you.</span></h2>
              <p className="mt-6 max-w-md text-muted-foreground">From capturing your product to shooting professional promotional videos, FAMARC helps businesses bring their ideas to life through on-location photography and video production.</p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-ink-foreground"><span className="size-2 animate-pulse rounded-full bg-accent" /> Available for on-location shoots</span>
            </div>
            <ul className="grid content-start gap-x-6 sm:grid-cols-2">
              {["Business promotional shoots", "Product photography", "Product video shoots", "Fashion & brand shoots", "Commercial advertisements", "Business profile videos", "Instagram reels shoots", "Restaurant & cafe shoots", "On-location video production", "Creative ad production"].map((t) => (
                <li key={t} className="flex items-center gap-3 border-b border-border py-3 text-sm"><Check className="size-4 shrink-0 text-primary" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="mt-16 grid auto-rows-[220px] gap-4 md:grid-cols-4">
            <Tile img={heroImg.url} label="Commercial Video Production" tag="Video" className="md:col-span-2 md:row-span-2" />
            <Tile img={fashionImg.url} label="Brand Promotional Shoots" tag="Photo" />
            <Tile img={productImg.url} label="Product Photography" tag="Photo" />
            <Tile img={locationImg.url} label="On-Location Video Production" tag="Video" className="md:col-span-2" />
          </div>
        </div>
      </section>

      {/* ADS */}
      <section id="ads" className="relative isolate bg-ink py-28 text-ink-foreground">
        <div className="absolute left-0 top-0 -z-10 size-[30rem] rounded-full bg-primary/40 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-primary-glow">Meta ads & performance marketing</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Reach the right audience. <span className="text-accent">Every rupee working.</span></h2>
            <p className="mt-6 max-w-lg text-ink-foreground/70">We plan, launch and optimise campaigns across Facebook and Instagram — built around your goals, tracked to results.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-brand p-7">
                <p className="eyebrow text-accent">Paid to FAMARC</p>
                <h3 className="mt-3 font-display text-xl font-bold">Ad Management Fee</h3>
                <p className="mt-3 text-sm text-ink-foreground/80">Covers strategy, creatives, campaign setup, monitoring and optimisation. Quoted per project.</p>
              </div>
              <div className="rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 p-7">
                <p className="eyebrow text-ink-foreground/60">Paid to Meta</p>
                <h3 className="mt-3 font-display text-xl font-bold">Advertising Budget</h3>
                <p className="mt-3 text-sm text-ink-foreground/70">The money spent to show your ads. You decide the budget, and it's billed by Meta directly.</p>
              </div>
            </div>
          </div>
          <ul className="self-center">
            {ADS.map((t, i) => (
              <li key={t} className="group flex items-center gap-4 border-b border-ink-foreground/10 py-3.5 transition hover:pl-2">
                <span className="font-mono text-xs text-ink-foreground/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="group-hover:text-accent">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectForm />

      <footer className="bg-ink py-12 text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img src={logoSquare.url} alt="FAMARC" loading="lazy" className="size-14 rounded-xl" />
            <p className="text-sm text-ink-foreground/60">© {new Date().getFullYear()} FAMARC. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {PHONES.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm hover:text-accent"><Phone className="size-4 text-primary-glow" />{p}</a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

function Tile({ img, label, tag, className = "" }: { img: string; label: string; tag: string; className?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-3xl ${className}`}>
      <img src={img} alt={label} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 pt-16 text-ink-foreground">
        <span className="eyebrow text-accent">{tag}</span>
        <p className="font-display font-bold">{label}</p>
      </figcaption>
    </figure>
  );
}

function ProjectForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [details, setDetails] = useState("");
  const ready = name.trim().length > 0 && picked.length > 0;
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <section id="start" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow text-primary">Start your project</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Tell us what you <span className="text-primary">need.</span></h2>
          <p className="mt-6 max-w-sm text-muted-foreground">Pick everything that applies. Your brief opens straight in WhatsApp — we'll reply there.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready) return;
            window.open(buildWhatsAppLink({ name, business, services: picked, details }), "_blank", "noopener");
          }}
          className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_80px_-40px] shadow-primary/40 sm:p-10"
        >
          <p className="eyebrow text-primary">01</p>
          <h3 className="mt-1 font-display text-lg font-bold">What do you need?</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {NEEDS.map((s) => {
              const on = picked.includes(s);
              return (
                <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={on}
                  className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                  {on && "✓ "}{s}
                </button>
              );
            })}
          </div>
          <p className="eyebrow mt-10 text-primary">02</p>
          <h3 className="mt-1 font-display text-lg font-bold">A little about you</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <input aria-label="Your name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
            <input aria-label="Business name" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
            <textarea aria-label="Project details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Anything else we should know? (optional)" rows={3} className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary sm:col-span-2" />
          </div>
          <button type="submit" disabled={!ready} className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition enabled:hover:bg-primary-glow disabled:opacity-40">
            <Send className="size-4" /> Send brief on WhatsApp
          </button>
          <p className="mt-3 text-xs text-muted-foreground">{ready ? `${picked.length} selected — ready to send.` : "Pick at least one service and add your name."}</p>
        </form>
      </div>
    </section>
  );
}
