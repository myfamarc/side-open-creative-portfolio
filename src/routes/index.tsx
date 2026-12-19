import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ExpertiseMap } from "@/components/expertise-map";
import { FaqSection } from "@/components/faq-section";
import { GuideWindow } from "@/components/guide-window";
import { HeroBriefCard } from "@/components/hero-brief-card";
import { PlanQuiz } from "@/components/plan-quiz";
import { PricingSection } from "@/components/pricing-section";
import { SiteFooter } from "@/components/site-footer";
import { TextCallButton } from "@/components/text-call-button";
import { TrustBar } from "@/components/trust-bar";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowUpRight, Check, MessageCircle, Play, Send, Video } from "lucide-react";
import heroPhoto from "@/assets/famarc_hero_photo.jpg";
import heroLogoFile from "@/assets/famarc_hero_wordmark.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { sendLeadBackup } from "@/lib/lead-backup";
import { MEET_SLOTS } from "@/lib/pricing-data";
import { buildFestiveLink, buildGoogleMeetLink, buildWhatsAppLink } from "@/lib/whatsapp";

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
      { name: "description", content: "FAMARC is a creative and digital marketing agency in Kanpur: video editing, data-driven Meta ads, websites, branding and social media." },
      { property: "og:title", content: "FAMARC | Creative & Digital Growth Agency" },
      { property: "og:description", content: "Video editing, data-driven Meta ads, websites and branding, all under one roof in Kanpur." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroPhoto },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroPhoto },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "FAMARC",
          description: "Creative and digital growth agency in Kanpur offering video editing, Meta ads, websites, branding and social media.",
          telephone: "+91-77040-70449",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kanpur",
            addressRegion: "UP",
            addressCountry: "IN",
          },
          sameAs: [
            "https://www.instagram.com/famarc.in/",
            "https://www.facebook.com/profile.php?id=61596926972377",
            "https://www.linkedin.com/company/famarc",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { n: "01", title: "Branding & Design", blurb: "Identities that make your business instantly recognisable.", items: ["Logo Design & Brand Identity", "Graphic Design"] },
  { n: "02", title: "Video & Shoots", blurb: "On-location photography, commercials and edits that sell.", items: ["Video Editing", "Commercial Video Production", "On-Location Photography & Videography", "Promotional Video Advertisements", "Product Photography & Videos"] },
  { n: "03", title: "Social & Content", blurb: "Consistent, scroll-stopping content that keeps you top of mind.", items: ["Social Media Management", "Instagram Reels & Content Creation"] },
  { n: "04", title: "Meta Ads", blurb: "Data-driven campaigns that reach the right audience without guesswork.", items: ["Meta Ads & Paid Advertising", "Facebook & Instagram Campaign Management", "Digital Marketing Strategy"] },
  { n: "05", title: "Web", blurb: "Fast, modern websites and landing pages that convert.", items: ["Website Development", "Landing Page Development"] },
];
const HOME_EXPERTISE_SERVICES = [
  { ...SERVICES[4]!, n: "01", title: "Websites" },
  { ...SERVICES[1]!, n: "02", title: "Video Editing" },
  { ...SERVICES[3]!, n: "03", title: "Meta Ads" },
];
const BRAND_GOALS = [
  "More Leads",
  "Higher Sales",
  "Better Brand Look",
  "More Reel Reach",
  "New Website",
  "Scale With Meta Ads",
];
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
      <section className="relative z-10 isolate bg-ink text-ink-foreground">
        <div className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-primary/50 blur-[140px]" />
        <div className="absolute -bottom-60 left-1/4 -z-10 size-[30rem] rounded-full bg-primary-glow/20 blur-[120px]" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <img src={heroLogo.url} alt="FAMARC" width={1570} height={209} className="h-4 w-auto sm:h-5" />
          <nav className="hidden gap-8 text-sm text-ink-foreground/70 md:flex">
            <a href="#work" className="nav-link hover:text-ink-foreground">Work</a>
            <a href="#services" className="nav-link hover:text-ink-foreground">Services</a>
            <a href="#ads" className="nav-link hover:text-ink-foreground">Meta Ads</a>
            <a href="/pricing" className="nav-link hover:text-ink-foreground">Pricing</a>
            <a href="/about" className="nav-link hover:text-ink-foreground">About</a>
          </nav>
          <TextCallButton />
        </header>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1.15fr_1fr] lg:pt-14">
          <div>
            <p className="eyebrow animate-rise text-primary-glow">Creative & Digital Growth Agency</p>
            <h1 className="animate-rise [animation-delay:120ms] mt-6 font-display text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">
              Creative<br />Ideas.<br />
              <span className="text-accent">Powerful</span><br />
              Execution<span className="text-primary-glow">.</span>
            </h1>
            <p className="animate-rise [animation-delay:240ms] mt-7 max-w-lg text-lg text-ink-foreground/75">From branding and content creation to commercial shoots and performance marketing, we help businesses build, communicate and grow.</p>
            <div className="animate-rise [animation-delay:360ms] mt-9 flex flex-wrap gap-3">
              <a href="/pricing" className="animate-sway inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-extrabold text-primary-foreground shadow-xl shadow-primary/40 hover:[animation-play-state:paused]"><MessageCircle className="size-5" /> View All Pricing</a>
              <a href="#work" className="inline-flex items-center rounded-full border border-ink-foreground/25 px-7 py-4 font-semibold hover:bg-ink-foreground/10">See our work</a>
            </div>
          </div>
          <HeroBriefCard photoUrl={heroPhoto} />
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

      <TrustBar />

      {/* SERVICES / EXPERTISE: Curve enters behind Hero above and hides behind Pricing below */}
      <ExpertiseMap
        services={HOME_EXPERTISE_SERVICES}
        previews={[heroImg.url, heroPhoto, locationImg.url]}
        onSelect={(service) => setSelectedService(service)}
      />

      <PricingSection />

      <PlanQuiz />

      {/* SHOOTS */}
      <section id="work" className="relative z-10 bg-background py-28">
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
          {/* 3-Card Vertical 9:16 Reels Showcase (swap images/links with real client Reels anytime) */}
          <div data-reveal className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-primary">Reels &amp; Short-Form Work</p>
                <h3 className="mt-2 font-display text-2xl font-black uppercase text-ink sm:text-3xl">
                  Built for the <span className="text-primary">vertical scroll.</span>
                </h3>
              </div>
              <a
                href="https://www.instagram.com/famarc.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-primary hover:underline underline-offset-4"
              >
                Watch more on Instagram <ArrowUpRight className="size-3.5" />
              </a>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { label: "Commercial Promo Reel", tag: "Shoot + Edit", img: heroPhoto },
                { label: "Product Launch Cut", tag: "9:16 Ad Edit", img: productImg.url },
                { label: "Brand Story Reel", tag: "Social Content", img: locationImg.url },
              ].map((reel) => (
                <a
                  key={reel.label}
                  href="https://www.instagram.com/famarc.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-[9/14] overflow-hidden rounded-3xl border-2 border-ink bg-ink shadow-[5px_5px_0_var(--color-primary)] transition hover:-translate-y-1.5"
                >
                  <img src={reel.img} alt={reel.label} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/15 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-ink bg-accent px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-ink">
                    {reel.tag}
                  </span>
                  <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-card/90 text-ink shadow-xl transition group-hover:scale-110 group-hover:bg-accent">
                    <Play className="ml-0.5 size-5 fill-current" />
                  </span>
                  <p className="absolute inset-x-4 bottom-4 font-display text-sm font-black uppercase text-ink-foreground sm:text-base">
                    {reel.label}
                  </p>
                </a>
              ))}
            </div>
          </div>
          <div data-reveal className="mt-16 grid auto-rows-[220px] gap-4 md:grid-cols-4">
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={heroImg.url} label="Commercial Video Production" tag="Video" className="md:col-span-2 md:row-span-2" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={fashionImg.url} label="Brand Promotional Shoots" tag="Photo" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={productImg.url} label="Product Photography" tag="Photo" />
            <Tile onClick={() => setSelectedService(SERVICES[1]!)} img={locationImg.url} label="On-Location Video Production" tag="Video" className="md:col-span-2" />
          </div>
        </div>
      </section>

      {/* ADS */}
      <section id="ads" className="relative z-10 isolate bg-ink py-28 text-ink-foreground">
        <div className="absolute left-0 top-0 -z-10 size-[30rem] rounded-full bg-primary/40 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <p className="eyebrow text-primary-glow">Meta ads & performance marketing</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Reach the right audience. <span className="text-accent">Every rupee working.</span></h2>
            <p className="mt-6 max-w-lg text-ink-foreground/70">We don't do experiments. We reach the right audience with data analysis and a data-driven approach.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-brand p-7 transition duration-300 hover:-translate-y-1.5">
                <p className="eyebrow text-accent">50% Management</p>
                <h3 className="mt-3 font-display text-xl font-bold">Ad Management Fee</h3>
                <p className="mt-3 text-sm text-ink-foreground/80">Covers data analysis, strategy, creatives, campaign setup, monitoring and optimisation.</p>
              </div>
              <div className="rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent">
                <p className="eyebrow text-ink-foreground/60">50% Ad Spend</p>
                <h3 className="mt-3 font-display text-xl font-bold">Advertising Budget</h3>
                <p className="mt-3 text-sm text-ink-foreground/70">The money spent directly on Meta to show your ads to the right audience.</p>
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

      <FaqSection />

      <SiteFooter />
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
  const [goals, setGoals] = useState<string[]>(["More Leads"]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [businessDetails, setBusinessDetails] = useState("");
  const [lacking, setLacking] = useState("");
  const [details, setDetails] = useState("");
  const [wantMeet, setWantMeet] = useState(true);
  const [slot, setSlot] = useState(MEET_SLOTS[0]!);
  const [step, setStep] = useState(1);
  const ready = name.trim().length > 0 && business.trim().length > 0;
  const toggleGoal = (g: string) => setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));
  const previewUrl = wantMeet
    ? buildGoogleMeetLink({ name, business, businessDetails, goals, lacking, slot, details })
    : buildWhatsAppLink({ name, business, businessDetails, services: [], goals, lacking, details });

  return (
    <section id="start" className="relative z-10 mx-auto max-w-7xl px-6 py-28">
      <div data-reveal>
          <p className="eyebrow text-primary">Tell us more about your brand</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Build the brand <span className="text-primary">you envision.</span></h2>
          <p className="mt-6 max-w-xl text-muted-foreground">Share your business name, ideas, goals, what you think your business is lacking, and how we can help you.</p>
        </div>
      <div className="mt-10 grid items-start gap-8 rounded-[2rem] bg-neutral-200 p-4 sm:p-8 lg:grid-cols-[1.25fr_0.95fr]">
        <div className="lg:order-2">
          <GuideWindow />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 3) {
              if (ready) setStep(step + 1);
              return;
            }
            if (ready) {
              sendLeadBackup({
                form: "bottom-brand-form",
                wantMeet,
                name,
                business,
                businessDetails,
                goals,
                lacking,
                details,
                slot: wantMeet ? slot : undefined,
              });
              window.open(previewUrl, "_blank", "noopener,noreferrer");
            }
          }}
          className="rounded-3xl bg-white p-6 sm:p-10 lg:order-1"
        >
          <div role="progressbar" aria-label={`Step ${step} of 3`} aria-valuenow={step} aria-valuemin={1} aria-valuemax={3} className="mb-8 flex justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <span key={n} className={`h-2 rounded-full transition-all duration-500 ${step === n ? "w-10 bg-primary" : "w-2 bg-primary/25"}`} />
            ))}
          </div>
          <div key={step} className="animate-rise">
            {step === 1 && (
              <div className="grid gap-5">
                <label className="block font-display text-base font-bold">Your name *
                  <input autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-base font-normal outline-hidden focus:border-primary" />
                </label>
                <label className="block font-display text-base font-bold">Business / Brand name *
                  <input autoComplete="organization" required value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Urban Threads, Kanpur" className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-base font-normal outline-hidden focus:border-primary" />
                </label>
                <label className="block font-display text-base font-bold">Tell us about your business
                  <textarea value={businessDetails} onChange={(e) => setBusinessDetails(e.target.value)} placeholder="What do you sell or offer? Who are your ideal customers?" rows={3} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-base font-normal outline-hidden focus:border-primary" />
                </label>
              </div>
            )}
            {step === 2 && (
              <div className="grid gap-6">
                <div>
                  <h3 className="font-display text-lg font-bold">Your main brand goals</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {BRAND_GOALS.map((g) => {
                      const on = goals.includes(g);
                      return (
                        <button type="button" key={g} onClick={() => toggleGoal(g)} aria-pressed={on}
                          className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-95 ${on ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border hover:border-primary"}`}>
                          {on && "✓ "}{g}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <label className="block font-display text-base font-bold">What do you think your business is lacking right now?
                  <textarea value={lacking} onChange={(e) => setLacking(e.target.value)} placeholder="e.g. Low leads, outdated website, inconsistent videos/reels, unclear branding, weak ad returns..." rows={3} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-base font-normal outline-hidden focus:border-primary" />
                </label>
              </div>
            )}
            {step === 3 && (
              <>
                <label className="block font-display text-base font-bold">Your ideas &amp; how we can help you
                  <textarea aria-label="Ideas and how we can help you" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Share your big ideas, upcoming launches, or exactly how you want FAMARC to help you grow." rows={3} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-base font-normal outline-hidden focus:border-primary" />
                </label>
                <div className="mt-4 rounded-2xl border border-primary/25 bg-secondary p-4">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold text-ink">
                    <input type="checkbox" checked={wantMeet} onChange={(e) => setWantMeet(e.target.checked)} className="size-4 accent-[var(--primary)]" />
                    <Video className="size-4 text-primary" /> Book a FREE Online Video Meeting with Our Expert
                  </label>
                  {wantMeet && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {MEET_SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                            slot === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-white text-foreground hover:border-primary"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-4 rounded-2xl bg-secondary p-4 text-sm">
                  <p className="eyebrow text-primary">Your message preview</p>
                  <p className="mt-2 whitespace-pre-line">{decodeURIComponent(previewUrl.split("text=")[1] ?? "")}</p>
                </div>
              </>
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="rounded-full border border-border px-6 py-4 font-bold hover:border-primary">Back</button>}
            <button key={step === 3 ? "send" : "next"} type="submit" disabled={!ready} className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-extrabold text-primary-foreground transition enabled:hover:bg-primary-glow disabled:opacity-40">
              {step < 3 ? <>Next <ArrowUpRight className="size-4" /></> : wantMeet ? <><Video className="size-4" /> Book Video Meeting on WhatsApp</> : <><Send className="size-4" /> Send Us on WhatsApp</>}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
