import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowUpRight, Check, Facebook, Instagram, Linkedin, MessageCircle, Send, Sparkles } from "lucide-react";
import footerLogoFile from "@/assets/famarc_footer_mark.png";
import heroLogoFile from "@/assets/famarc_hero_wordmark.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { buildContactLink, buildFestiveLink, buildWhatsAppLink, buildChatLink, WHATSAPP_PRIMARY, WHATSAPP_SECONDARY } from "@/lib/whatsapp";

const footerLogo = { url: footerLogoFile };
const heroLogo = { url: heroLogoFile };
// Stock photos from Unsplash (free Unsplash License)
const heroImg = { url: "https://images.unsplash.com/photo-1725264775969-0057e7dd76c9?fm=jpg&q=80&w=1600&auto=format&fit=crop" };
const fashionImg = { url: "https://images.unsplash.com/photo-1762314908181-42bbf3793da2?fm=jpg&q=80&w=1600&auto=format&fit=crop" };
const productImg = { url: "https://images.unsplash.com/photo-1760920250029-36af9369a0bb?fm=jpg&q=80&w=1600&auto=format&fit=crop" };
const locationImg = { url: "https://images.unsplash.com/photo-1586022045111-7c6a4c2fe8e4?fm=jpg&q=80&w=1600&auto=format&fit=crop" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FAMARC | Marketing Agency & Video Editing in Kanpur" },
      { name: "description", content: "FAMARC is a creative and digital marketing agency in Kanpur: branding, video editing, social content, Meta ads and websites." },
      { property: "og:title", content: "FAMARC | Creative & Digital Growth Agency" },
      { property: "og:description", content: "Branding, shoots, social, Meta ads and web, all under one roof." },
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
  const [selectedService, setSelectedService] = useState<(typeof SERVICES)[number] | null>(null);
  useScrollReveal();
  return (
    <main className="overflow-x-hidden bg-background font-sans text-foreground">
      {/* FESTIVE STRIP */}
      <div className="bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">
        🎄 Christmas &amp; New Year are on the way! Give your business a festive boost 🚀{" "}
        <a href={buildFestiveLink()} target="_blank" rel="noreferrer" className="whitespace-nowrap font-bold text-accent underline underline-offset-4">Click here 👉</a>
      </div>

      {/* HERO */}
      <section className="relative isolate bg-ink text-ink-foreground">
        <div className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-primary/50 blur-[140px]" />
        <div className="absolute -bottom-60 left-1/4 -z-10 size-[30rem] rounded-full bg-primary-glow/20 blur-[120px]" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <img src={heroLogo.url} alt="FAMARC" width={1570} height={209} className="h-4 w-auto sm:h-5" />
          <nav className="hidden gap-8 text-sm text-ink-foreground/70 md:flex">
            <a href="#work" className="nav-link hover:text-ink-foreground">Work</a>
            <a href="#services" className="nav-link hover:text-ink-foreground">Services</a>
            <a href="#ads" className="nav-link hover:text-ink-foreground">Meta Ads</a>
          </nav>
          <a href="#start" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-extrabold text-accent-foreground transition hover:scale-105"><MessageCircle className="size-4" /> Contact Us</a>
        </header>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-10 lg:grid-cols-[1.3fr_1fr] lg:pt-20">
          <div>
            <p className="eyebrow animate-rise text-primary-glow">Creative & Digital Growth Agency</p>
            <h1 className="animate-rise [animation-delay:120ms] mt-6 font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
              Creative<br />Ideas.<br />
              <span className="text-outline text-primary-glow">Powerful</span><br />
              Execution<span className="text-accent">.</span>
            </h1>
            <p className="animate-rise [animation-delay:240ms] mt-8 max-w-lg text-lg text-ink-foreground/70">From branding and content creation to commercial shoots and performance marketing, we help businesses build, communicate and grow.</p>
            <div className="animate-rise [animation-delay:360ms] mt-10 flex flex-wrap gap-3">
              <a href="#start" className="animate-sway inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-extrabold text-primary shadow-xl hover:[animation-play-state:paused]"><MessageCircle className="size-5" /> Contact Us!</a>
              <a href="#work" className="inline-flex items-center rounded-full border border-ink-foreground/25 px-7 py-4 font-semibold hover:bg-ink-foreground/10">See our work</a>
            </div>
          </div>
          <div className="animate-rise [animation-delay:300ms] relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-brand" />
            <div className="relative overflow-hidden rounded-[2rem]">
              <img src={heroImg.url} alt="Sony mirrorless camera" fetchPriority="high" width={1200} height={1600} className="aspect-[3/4] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent p-6 pt-24">
                <p className="eyebrow text-accent">Brand · Shoot · Social · Ads · Web</p>
                <p className="mt-2 font-display text-xl font-bold">A creative & digital growth agency for modern businesses.</p>
              </div>
            </div>
            <div className="animate-float absolute -left-6 top-10 hidden rotate-[-8deg] rounded-2xl bg-accent px-4 py-3 font-display text-sm font-bold text-accent-foreground shadow-xl sm:block">
              <Sparkles className="mb-1 size-4" /> All-in-one studio
            </div>
          </div>
        </div>
        <div className="border-y border-ink-foreground/10 bg-primary py-4">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-10 font-display text-2xl font-bold">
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

      {/* SHOOTS */}
      <section id="work" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div data-reveal>
              <p className="eyebrow text-primary">Commercial photography & video shoots</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">We bring the camera <span className="text-primary">to you.</span></h2>
              <p className="mt-6 max-w-md text-muted-foreground">From capturing your product to shooting professional promotional videos, FAMARC helps businesses bring their ideas to life through on-location photography and video production.</p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-ink-foreground"><span className="size-2 animate-pulse rounded-full bg-accent" /> Available for on-location shoots</span>
            </div>
            <ul data-reveal className="grid content-start gap-x-6 sm:grid-cols-2">
              {["Business promotional shoots", "Product photography", "Product video shoots", "Fashion & brand shoots", "Commercial advertisements", "Business profile videos", "Instagram reels shoots", "Restaurant & cafe shoots", "On-location video production", "Creative ad production"].map((t) => (
                <li key={t} className="border-b border-border">
                  <button type="button" onClick={() => setSelectedService(SERVICES[1]!)} className="group flex w-full items-center gap-3 py-3 text-left text-sm"><Check className="size-4 shrink-0 text-primary transition group-hover:scale-150" /><span className="transition group-hover:translate-x-1.5 group-hover:text-primary">{t}</span></button>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="mt-16 grid auto-rows-[220px] gap-4 md:grid-cols-4">
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={heroImg.url} label="Commercial Video Production" tag="Video" className="md:col-span-2 md:row-span-2" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={fashionImg.url} label="Brand Promotional Shoots" tag="Photo" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={productImg.url} label="Product Photography" tag="Photo" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={locationImg.url} label="On-Location Video Production" tag="Video" className="md:col-span-2" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto w-full max-w-7xl px-6 py-28">
        <div data-reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-primary">Services</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Everything your brand needs, <span className="text-primary">under one roof.</span></h2>
          </div>
          <p className="text-muted-foreground lg:max-w-md lg:justify-self-end">Every project is scoped to your goals, so pricing is shared on enquiry. Choose a service to get started.</p>
        </div>
        <div className="mt-14 grid gap-12">
          {SERVICES.map((service) => (
            <div key={service.n} className="grid items-start gap-5 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
              <div data-reveal>
                <div className="rounded-2xl bg-brand p-6 text-primary-foreground shadow-[0_24px_50px_-24px] shadow-primary transition duration-300 hover:-translate-y-1.5 sm:p-7">
                  <span className="font-mono text-xs text-primary-foreground/70">{service.n}</span>
                  <h3 className="mt-4 font-display text-2xl font-black leading-tight sm:text-3xl">{service.title}</h3>
                  <p className="mt-4 max-w-xs text-sm text-primary-foreground/80">{service.blurb}</p>
                </div>
              </div>
              <ul data-reveal className="divide-y divide-border border-y border-border">
                {service.items.map((item, i) => (
                  <li key={item}>
                    <button type="button" onClick={() => setSelectedService(service)} aria-label={`Enquire about ${item}`} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 text-left sm:gap-5">
                      <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-base font-bold transition group-hover:translate-x-2 group-hover:text-primary sm:text-xl">{item}</span>
                      <span className="grid size-9 place-items-center rounded-full border border-border transition group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ADS */}
      <section id="ads" className="relative isolate bg-ink py-28 text-ink-foreground">
        <div className="absolute left-0 top-0 -z-10 size-[30rem] rounded-full bg-primary/40 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <p className="eyebrow text-primary-glow">Meta ads & performance marketing</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Reach the right audience. <span className="text-accent">Every rupee working.</span></h2>
            <p className="mt-6 max-w-lg text-ink-foreground/70">We plan, launch and optimise campaigns across Facebook and Instagram, built around your goals and tracked to results.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-brand p-7 transition duration-300 hover:-translate-y-1.5">
                <p className="eyebrow text-accent">Paid to FAMARC</p>
                <h3 className="mt-3 font-display text-xl font-bold">Ad Management Fee</h3>
                <p className="mt-3 text-sm text-ink-foreground/80">Covers strategy, creatives, campaign setup, monitoring and optimisation. Quoted per project.</p>
              </div>
              <div className="rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent">
                <p className="eyebrow text-ink-foreground/60">Paid to Meta</p>
                <h3 className="mt-3 font-display text-xl font-bold">Advertising Budget</h3>
                <p className="mt-3 text-sm text-ink-foreground/70">The money spent to show your ads. You decide the budget, and it's billed by Meta directly.</p>
              </div>
            </div>
          </div>
          <ul data-reveal className="self-center">
            {ADS.map((t, i) => (
              <li key={t} className="border-b border-ink-foreground/10">
                <button type="button" onClick={() => setSelectedService(SERVICES[3]!)} className="group flex w-full items-center gap-4 py-3.5 text-left transition-all hover:pl-2">
                  <span className="font-mono text-xs text-ink-foreground/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="group-hover:text-accent">{t}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectForm />

      {/* KANPUR */}
      <section aria-labelledby="kanpur" className="border-t border-border px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 id="kanpur" className="font-display text-2xl font-black sm:text-3xl">Marketing agency & video editing in Kanpur</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">FAMARC is a creative and digital marketing agency in Kanpur, India, offering branding, video production and editing, social media, Meta ads and websites for local businesses.</p>
          <p className="mt-3 text-muted-foreground">Video editor: <a href="https://www.theharshitupadhyay.com" target="_blank" rel="noreferrer" className="font-bold text-primary underline underline-offset-4">Harshit Upadhyay</a></p>
        </div>
      </section>

      <footer className="border-t border-border bg-secondary pb-28 pt-14 text-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-4">
            <img src={footerLogo.url} alt="FAMARC" width={705} height={705} loading="lazy" className="size-16 rounded-2xl object-cover" />
            <div>
              <p className="font-display text-2xl font-black">FAMARC</p>
              <p className="eyebrow text-muted-foreground">Since 2026</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start gap-3">
            {[WHATSAPP_PRIMARY, WHATSAPP_SECONDARY].map((number, i) => (
              <a key={number} href={buildChatLink(number)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-primary-foreground transition hover:translate-x-1.5 hover:bg-primary-glow">
                <MessageCircle className="size-4" /> WhatsApp {i + 1}
              </a>
            ))}
          </div>
          <div className="mt-8 flex gap-6">
            <a href="https://www.instagram.com/famarc.in/" target="_blank" rel="noreferrer" aria-label="FAMARC on Instagram" className="social-link"><Instagram className="size-5" /></a>
            <a href="https://www.facebook.com/profile.php?id=61596926972377" target="_blank" rel="noreferrer" aria-label="FAMARC on Facebook" className="social-link"><Facebook className="size-5" /></a>
            <a href="https://www.linkedin.com/company/famarc" target="_blank" rel="noreferrer" aria-label="FAMARC on LinkedIn" className="social-link"><Linkedin className="size-5" /></a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">© {new Date().getFullYear()} FAMARC · Kanpur, India</p>
        </div>
      </footer>
      <a href={buildContactLink()} target="_blank" rel="noreferrer" aria-label="Contact us on WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-extrabold text-primary-foreground shadow-xl ring-2 ring-white/40 transition hover:scale-105 active:scale-95">
        <MessageCircle className="size-5" /> Contact Us
      </a>
      {selectedService && <ServiceInquiryDialog service={selectedService} onClose={() => setSelectedService(null)} />}
    </main>
  );
}

function ServiceInquiryDialog({ service, onClose }: { service: (typeof SERVICES)[number]; onClose: () => void }) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[2rem] border-border bg-background p-6 sm:max-w-xl sm:p-9">
        <DialogHeader className="pr-8 text-left">
          <p className="eyebrow text-primary">Service enquiry</p>
          <DialogTitle className="font-display text-2xl font-bold sm:text-3xl">{service.title}</DialogTitle>
          <DialogDescription className="pt-2">{service.blurb} Tell us a little about your business and continue in WhatsApp.</DialogDescription>
        </DialogHeader>
        <ul className="flex flex-wrap gap-2" aria-label={`${service.title} includes`}>
          {service.items.map((item) => <li key={item} className="rounded-full border border-border bg-card px-3 py-2 text-xs">{item}</li>)}
        </ul>
        <form
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(buildWhatsAppLink({ name, business, location, services: [service.title], details }), "_blank", "noopener,noreferrer");
          }}
        >
          <input aria-label="Your name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className="min-w-0 rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary" />
          <input aria-label="Business name" autoComplete="organization" required value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Business name" className="min-w-0 rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary" />
          <input aria-label="Business location" autoComplete="address-level2" required value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Business location" className="min-w-0 rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary sm:col-span-2" />
          <textarea aria-label="Project details" value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Anything else we should know? (optional)" rows={3} className="min-w-0 rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary sm:col-span-2" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary-glow sm:col-span-2">
            <Send className="size-4" /> Continue to WhatsApp
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Tile({ img, label, tag, onClick, className = "" }: { img: string; label: string; tag: string; onClick: () => void; className?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-3xl ${className}`}>
      <button type="button" onClick={onClick} aria-label={`Enquire about ${label}`} className="absolute inset-0 z-10 rounded-3xl" />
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
  const progress = (picked.length > 0 ? 50 : 0) + (name.trim() ? 50 : 0);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <section id="start" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
        <div data-reveal>
          <p className="eyebrow text-primary">Start your project</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Tell us what you <span className="text-primary">need.</span></h2>
          <p className="mt-6 max-w-sm text-muted-foreground">Pick everything that applies. Your brief opens straight in WhatsApp, where you can send it to us.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready) return;
            window.open(buildWhatsAppLink({ name, business, services: picked, details }), "_blank", "noopener");
          }}
          className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_80px_-40px] shadow-primary/40 sm:p-10"
        >
          <div className="mb-8">
            <div className="flex justify-between text-sm font-extrabold"><span>{progress === 100 ? "All set! 🎉" : progress ? "Almost there 👍" : "Let's start 👇"}</span><span className="text-primary">{progress}%</span></div>
            <div role="progressbar" aria-label="Form progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <p className="eyebrow text-primary">01</p>
          <h3 className="mt-1 font-display text-lg font-bold">What do you need?</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {NEEDS.map((s) => {
              const on = picked.includes(s);
              return (
                <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={on}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-1 active:scale-90 ${on ? "scale-105 border-primary bg-primary text-primary-foreground shadow-lg" : "border-border hover:border-primary"}`}>
                  {on && "✓ "}{s}
                </button>
              );
            })}
          </div>
          {picked.length > 0 && <button type="button" onClick={() => setPicked([])} className="mt-3 text-xs font-bold text-primary underline">Clear {picked.length} selected</button>}
          <p className="eyebrow mt-10 text-primary">02</p>
          <h3 className="mt-1 font-display text-lg font-bold">A little about you</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <input aria-label="Your name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
            <input aria-label="Business name" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
            <textarea aria-label="Project details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Anything else we should know? (optional)" rows={3} className="rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary sm:col-span-2" />
          </div>
          {ready && (
            <div className="animate-rise mt-6 rounded-2xl bg-secondary p-4 text-sm">
              <p className="eyebrow text-primary">Your message preview</p>
              <p className="mt-2 whitespace-pre-line">{decodeURIComponent(buildWhatsAppLink({ name, business, services: picked, details }).split("text=")[1] ?? "")}</p>
            </div>
          )}
          <button type="submit" disabled={!ready} className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition enabled:hover:bg-primary-glow disabled:opacity-40">
            <Send className="size-4" /> Send brief on WhatsApp
          </button>
          <p className="mt-3 text-xs text-muted-foreground">{ready ? `${picked.length} selected, ready to send.` : "Pick at least one service and add your name."}</p>
        </form>
      </div>
    </section>
  );
}
