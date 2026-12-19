import { useState } from "react";
import { ArrowUpRight, Sparkles, Video } from "lucide-react";
import { PricingCard } from "@/components/pricing-card";
import { CARE_ADDON_PRICE, META_ADS_PLANS, WEBSITE_PLANS } from "@/lib/pricing-data";
import { buildGoogleMeetLink } from "@/lib/whatsapp";

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<"websites" | "meta-ads">("websites");
  const [includeCare, setIncludeCare] = useState(false);

  const plans = activeTab === "websites" ? WEBSITE_PLANS : META_ADS_PLANS;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative z-10 overflow-x-clip border-t border-border bg-secondary py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-16 size-[26rem] rounded-full bg-primary/12 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-12 size-[22rem] rounded-full bg-accent/25 blur-[100px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary">Transparent Pricing</p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-4xl font-black uppercase leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Website &amp; Ads.<br />
              <span className="text-primary">Clear pricing.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
              Starting prices shown below. Need branding, video shoots or social media too? Open our full pricing page.
            </p>
          </div>

          <a
            href="/pricing"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-card px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.1em] text-ink shadow-[4px_4px_0_var(--color-primary)] transition hover:-translate-y-0.5 hover:bg-accent"
          >
            <Sparkles className="size-3.5 text-primary" /> All Services Pricing <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Category Tabs + Optional Care Plan Toggle */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Pricing categories"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-card p-1.5 shadow-[4px_4px_0_var(--color-ink)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "websites"}
              onClick={() => setActiveTab("websites")}
              className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-black uppercase tracking-[0.1em] transition ${
                activeTab === "websites"
                  ? "bg-ink text-ink-foreground"
                  : "text-muted-foreground hover:text-ink"
              }`}
            >
              Websites
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "meta-ads"}
              onClick={() => setActiveTab("meta-ads")}
              className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-black uppercase tracking-[0.1em] transition ${
                activeTab === "meta-ads"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-ink"
              }`}
            >
              Meta Ads
            </button>
          </div>

          {activeTab === "websites" ? (
            <button
              type="button"
              aria-pressed={includeCare}
              onClick={() => setIncludeCare((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                includeCare
                  ? "bg-primary text-primary-foreground shadow-[3px_3px_0_var(--color-ink)]"
                  : "bg-card text-ink hover:bg-accent"
              }`}
            >
              <span>{includeCare ? "✓" : "+"} Monthly Care</span>
              <span className="rounded-full bg-accent px-2 py-0.5 text-[9px] font-black text-ink">
                {CARE_ADDON_PRICE}
              </span>
            </button>
          ) : (
            <p className="rounded-full border border-ink/20 bg-card px-4 py-2 font-mono text-[11px] font-semibold text-muted-foreground">
              50% ad spend &amp; 50% management. Data-driven approach.
            </p>
          )}
        </div>

        {/* Active 3-Column Pricing Grid */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              includeCare={activeTab === "websites" && includeCare}
            />
          ))}
        </div>

        {/* Online Video Meeting Banner */}
        <div
          data-reveal
          className="mt-12 grid gap-6 rounded-[2rem] border-2 border-ink bg-ink p-7 text-ink-foreground shadow-[7px_7px_0_var(--color-accent)] sm:p-9 lg:grid-cols-[1.35fr_auto] lg:items-center"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.14em] text-ink">
              <Video className="size-3.5" /> Free 20-Min Strategy Call
            </p>
            <h3 className="mt-4 font-display text-2xl font-black uppercase leading-tight sm:text-3xl">
              Online Video Meeting <span className="text-accent">with our expert.</span>
            </h3>
            <p className="mt-2 max-w-xl text-sm text-ink-foreground/75 sm:text-base">
              Confused which plan fits your business? Hop on a quick Online Video Meeting. We'll audit your brand, spot growth gaps, and give you a clear custom roadmap.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={buildGoogleMeetLink({ services: [activeTab === "websites" ? "Website" : "Meta Ads"] })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 font-mono text-xs font-black uppercase tracking-[0.1em] text-ink shadow-[0_4px_0_var(--color-primary-glow)] transition hover:bg-ink-foreground"
            >
              <Video className="size-4" /> Book Free Video Meeting
            </a>
            <a
              href="/pricing"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-ink-foreground/25 px-6 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-foreground transition hover:border-accent hover:text-accent"
            >
              Custom Package <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
