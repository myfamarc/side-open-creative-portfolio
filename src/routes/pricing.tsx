import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Calendar, Send, Sparkles, Video } from "lucide-react";
import heroLogoFile from "@/assets/famarc_hero_wordmark.png";
import { PricingCard } from "@/components/pricing-card";
import { SiteFooter } from "@/components/site-footer";
import { TextCallButton } from "@/components/text-call-button";
import { sendLeadBackup } from "@/lib/lead-backup";
import {
  ALL_SERVICE_PRICING,
  BUDGET_RANGES,
  CUSTOM_SERVICE_OPTIONS,
  MEET_SLOTS,
} from "@/lib/pricing-data";
import { buildGoogleMeetLink, buildWhatsAppLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "All Services Pricing | FAMARC Creative & Digital Agency" },
      {
        name: "description",
        content:
          "Transparent pricing for websites, Meta ads, branding, video shoots, reels editing, social media management, custom packages, and free Online Video Meeting strategy calls.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [filter, setFilter] = useState<string>("all");

  // Custom package builder state
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [picked, setPicked] = useState<string[]>(["Landing Page (₹4,999)", "Meta Ads (₹10,499+)"]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]!);
  const [wantMeet, setWantMeet] = useState(true);
  const [slot, setSlot] = useState(MEET_SLOTS[0]!);
  const [details, setDetails] = useState("");

  const toggleService = (service: string) =>
    setPicked((prev) => (prev.includes(service) ? prev.filter((x) => x !== service) : [...prev, service]));

  const visibleCategories =
    filter === "all"
      ? ALL_SERVICE_PRICING
      : ALL_SERVICE_PRICING.filter((c) => c.id === filter);

  const ready = name.trim().length > 0 && business.trim().length > 0;

  return (
    <main className="overflow-x-hidden bg-background font-sans text-foreground">
      {/* Dark Hero Header */}
      <section className="relative isolate bg-ink text-ink-foreground">
        <div className="absolute -right-32 -top-32 -z-10 size-[34rem] rounded-full bg-primary/45 blur-[130px]" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="/" aria-label="FAMARC home">
            <img src={heroLogoFile} alt="FAMARC" width={1570} height={209} className="h-4 w-auto sm:h-5" />
          </a>
          <nav className="hidden gap-8 text-sm text-ink-foreground/70 md:flex">
            <a href="/" className="nav-link hover:text-ink-foreground">Home</a>
            <a href="#all-plans" className="nav-link hover:text-ink-foreground">All Plans</a>
            <a href="#custom-package" className="nav-link hover:text-ink-foreground">Custom Package</a>
            <a href="#google-meet" className="nav-link hover:text-ink-foreground">Online Video Meeting</a>
          </nav>
          <TextCallButton />
        </header>

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-10">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink-foreground/70 hover:text-accent"
          >
            <ArrowLeft className="size-3.5" /> Back to Home
          </a>
          <p className="eyebrow mt-6 text-primary-glow">Full Rate Card &amp; Custom Quotes</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">
            Every Service.<br />
            <span className="text-accent">Honest Pricing.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-ink-foreground/75 sm:text-lg">
            Compare packages for Websites, Meta Ads, Logo Design, Video Shoots, and Social Media, or build your own custom bundle and book a free Online Video Meeting with Our Expert.
          </p>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Services" },
              ...ALL_SERVICE_PRICING.map((c) => ({ id: c.id, label: c.label })),
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`rounded-full border-2 px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.1em] transition ${
                    active
                      ? "border-accent bg-accent text-ink"
                      : "border-ink-foreground/20 bg-ink-foreground/5 text-ink-foreground/80 hover:border-ink-foreground/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="#custom-package"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-primary-glow bg-primary px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.1em] text-primary-foreground hover:bg-primary-glow"
            >
              <Sparkles className="size-3.5" /> Custom Package
            </a>
          </div>
        </div>
      </section>

      {/* All Service Pricing Categories */}
      <div id="all-plans" className="divide-y divide-border">
        {visibleCategories.map((category, idx) => (
          <section
            key={category.id}
            id={category.id}
            className={`py-20 sm:py-24 ${idx % 2 === 1 ? "bg-secondary/70" : "bg-background"}`}
          >
            <div className="mx-auto max-w-7xl px-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow text-primary">{category.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-black uppercase leading-tight text-ink sm:text-5xl">
                    {category.heading}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                  {category.description}
                </p>
              </div>

              <div className="mt-12 grid gap-7 lg:grid-cols-3 lg:items-stretch">
                {category.plans.map((plan) => (
                  <PricingCard key={plan.id} plan={plan} />
                ))}
              </div>

              {category.note && (
                <p className="mt-8 rounded-2xl border border-border bg-card px-5 py-3.5 text-sm font-medium text-muted-foreground">
                  {category.note}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Custom Package Builder + Online Video Meeting */}
      <section id="custom-package" className="border-t border-border bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <p className="eyebrow text-primary-glow">Build Your Bundle</p>
              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight sm:text-5xl">
                Need a <span className="text-accent">Custom Package?</span>
              </h2>
              <p className="mt-4 max-w-xl text-ink-foreground/75">
                Pick the exact services you need, choose your budget range, and get a tailored quote directly on WhatsApp, with an optional free Online Video Meeting.
              </p>

              <form
                className="mt-8 grid gap-6 rounded-[2rem] border-2 border-ink-foreground/15 bg-ink-foreground/5 p-6 sm:p-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!ready) return;
                  sendLeadBackup({
                    form: "custom-package",
                    name,
                    business,
                    services: picked,
                    budget,
                    wantMeet,
                    slot: wantMeet ? slot : undefined,
                    details,
                  });
                  const url = wantMeet
                    ? buildGoogleMeetLink({ name, business, slot, services: picked, budget, details })
                    : buildWhatsAppLink({
                        name,
                        business,
                        services: picked,
                        details: [`Budget: ${budget}`, details.trim()].filter(Boolean).join("\n"),
                      });
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-foreground/70">
                    Your Name *
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-xl border border-ink-foreground/20 bg-ink px-4 py-3 text-sm font-normal text-ink-foreground outline-hidden focus:border-accent"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-foreground/70">
                    Business / City *
                    <input
                      required
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Business name, city"
                      className="rounded-xl border border-ink-foreground/20 bg-ink px-4 py-3 text-sm font-normal text-ink-foreground outline-hidden focus:border-accent"
                    />
                  </label>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-foreground/70">
                    Pick Services ({picked.length} selected)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CUSTOM_SERVICE_OPTIONS.map((item) => {
                      const on = picked.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleService(item)}
                          className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                            on
                              ? "border-accent bg-accent text-ink"
                              : "border-ink-foreground/20 bg-ink/60 text-ink-foreground/80 hover:border-ink-foreground/50"
                          }`}
                        >
                          {on ? "✓ " : ""}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-foreground/70">
                    Estimated Budget
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {BUDGET_RANGES.map((b) => (
                      <button
                        key={b}
                        type="button"
                        aria-pressed={budget === b}
                        onClick={() => setBudget(b)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                          budget === b
                            ? "border-primary-glow bg-primary text-primary-foreground"
                            : "border-ink-foreground/20 bg-ink/60 text-ink-foreground/75 hover:border-ink-foreground/45"
                        }`}
                      >
                        {budget === b ? "● " : "○ "}
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-accent/35 bg-accent/10 p-4">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={wantMeet}
                      onChange={(e) => setWantMeet(e.target.checked)}
                      className="size-4 accent-[#c6ff3f]"
                    />
                    <span className="text-sm font-bold text-accent">
                      Also book a FREE Online Video Meeting with Our Expert
                    </span>
                  </label>
                  {wantMeet && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {MEET_SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                            slot === s
                              ? "border-accent bg-accent text-ink"
                              : "border-ink-foreground/25 text-ink-foreground/80"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your goals or deadlines (optional)"
                  className="rounded-xl border border-ink-foreground/20 bg-ink px-4 py-3 text-sm text-ink-foreground outline-hidden focus:border-accent"
                />

                <button
                  type="submit"
                  disabled={!ready}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-ink bg-accent px-7 font-mono text-xs font-black uppercase tracking-[0.1em] text-ink shadow-[0_5px_0_var(--color-primary-glow)] transition enabled:hover:bg-ink-foreground disabled:opacity-45"
                >
                  {wantMeet ? <Video className="size-4" /> : <Send className="size-4" />}
                  {wantMeet ? "Request Custom Quote & Video Meeting" : "Send Custom Quote on WhatsApp"}
                </button>
              </form>
            </div>

            {/* Online Video Meeting Highlight Card */}
            <aside
              id="google-meet"
              className="rounded-[2rem] border-2 border-ink bg-accent p-7 text-ink shadow-[8px_8px_0_var(--color-primary)] lg:sticky lg:top-8 sm:p-9"
            >
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-card px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.14em] text-ink">
                <Calendar className="size-3.5 text-primary" /> Free 20-Min Session
              </span>
              <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight">
                Online Video Meeting With Our Expert
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/85 sm:text-base">
                Not sure whether you need a ₹4,999 landing page, Meta ads, or a full monthly growth bundle? Talk directly to our strategist with zero sales pressure.
              </p>
              <ul className="mt-6 space-y-3 border-y border-ink/20 py-5 text-sm font-bold">
                <li>01 · Quick audit of your current brand &amp; website</li>
                <li>02 · Clear gaps costing you leads right now</li>
                <li>03 · Honest recommended plan &amp; timeline</li>
                <li>04 · Custom bundle quote if you need multiple services</li>
              </ul>
              <a
                href={buildGoogleMeetLink({ services: picked, budget })}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-6 font-mono text-xs font-black uppercase tracking-[0.1em] text-ink-foreground shadow-[0_4px_0_var(--color-primary)] transition hover:bg-primary"
              >
                <Video className="size-4" /> Instant Book on WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
