import { ArrowUpRight, Check, Clock, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { CARE_ADDON_PRICE, CARE_FEATURES, type PricingPlan } from "@/lib/pricing-data";
import { buildGoogleMeetLink, buildPricingLink } from "@/lib/whatsapp";

export function PricingCard({
  plan,
  includeCare = false,
  compact = false,
}: {
  plan: PricingPlan;
  includeCare?: boolean;
  compact?: boolean;
}) {
  const isPopular = Boolean(plan.popular);

  return (
    <article
      className={`relative flex flex-col rounded-[1.75rem] border-2 border-ink transition duration-300 hover:-translate-y-1.5 ${
        compact ? "p-6 sm:p-7" : "p-7 sm:p-8"
      } ${
        isPopular
          ? "bg-ink text-ink-foreground shadow-[7px_7px_0_var(--color-primary)] lg:-translate-y-3"
          : "bg-card text-foreground shadow-[6px_6px_0_var(--color-primary)]"
      }`}
    >
      {isPopular && (
        <span className="absolute -top-4 right-6 inline-flex rotate-[-3deg] items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-3.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0_var(--color-ink)]">
          <Sparkles className="size-3.5" /> Most Popular
        </span>
      )}

      <div className="flex items-center justify-between gap-2">
        <span
          className={`font-mono text-xs font-bold tracking-[0.18em] ${
            isPopular ? "text-accent" : "text-primary"
          }`}
        >
          {plan.n}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] ${
            isPopular
              ? "bg-ink-foreground/10 text-ink-foreground/85"
              : "bg-secondary text-secondary-foreground"
          }`}
        >
          <Clock className="size-3" /> {plan.delivery}
        </span>
      </div>

      <h3 className="mt-5 font-display text-2xl font-black uppercase leading-tight sm:text-[1.5rem]">
        {plan.name}
      </h3>
      <p
        className={`mt-2 text-sm leading-relaxed ${
          isPopular ? "text-ink-foreground/75" : "text-muted-foreground"
        }`}
      >
        {plan.tagline}
      </p>

      {/* Price Block with Strikethrough & Save Badge */}
      <div
        className={`mt-6 border-y py-5 ${
          isPopular ? "border-ink-foreground/15" : "border-border"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <p
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
              isPopular ? "text-ink-foreground/60" : "text-muted-foreground"
            }`}
          >
            {plan.pricePrefix ?? "Starting from"}
          </p>
          {plan.saveBadge && (
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-[0.08em] ${
                isPopular ? "bg-accent text-ink" : "bg-primary/12 text-primary"
              }`}
            >
              {plan.saveBadge}
            </span>
          )}
        </div>
        {plan.originalPrice && (
          <p
            className={`mt-1.5 font-display text-lg font-bold line-through decoration-2 ${
              isPopular
                ? "text-ink-foreground/45 decoration-accent"
                : "text-muted-foreground/70 decoration-destructive"
            }`}
          >
            {plan.originalPrice}
          </p>
        )}
        <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
          <span
            className={`font-display font-black tracking-tight ${
              plan.price.length > 10 ? "text-2xl sm:text-[1.75rem]" : "text-4xl sm:text-[2.5rem]"
            }`}
          >
            {plan.price}
          </span>
          {!plan.isCustom && (
            <span
              className={`whitespace-nowrap font-mono text-xs font-medium ${
                isPopular ? "text-ink-foreground/60" : "text-muted-foreground"
              }`}
            >
              {plan.unit}
            </span>
          )}
        </div>
        {includeCare && (
          <p
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] ${
              isPopular ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"
            }`}
          >
            + {CARE_ADDON_PRICE} monthly care
          </p>
        )}
      </div>

      {/* Feature List */}
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm font-medium">
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-ink ${
                isPopular ? "bg-accent text-ink" : "bg-[#e5dcff] text-ink"
              }`}
            >
              <Check className="size-3 stroke-[3]" />
            </span>
            <span className={isPopular ? "text-ink-foreground/90" : "text-foreground/90"}>
              {feature}
            </span>
          </li>
        ))}
        {includeCare &&
          CARE_FEATURES.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm font-semibold">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-ink bg-primary text-primary-foreground">
                <ShieldCheck className="size-3 stroke-[2.5]" />
              </span>
              <span className={isPopular ? "text-accent" : "text-primary"}>
                {feature}
              </span>
            </li>
          ))}
      </ul>

      {/* CTA Button */}
      <a
        href={
          plan.isCustom
            ? buildGoogleMeetLink({ services: [plan.name] })
            : buildPricingLink(plan.name, `${plan.price} ${plan.unit}`, includeCare)
        }
        target="_blank"
        rel="noreferrer"
        className={`mt-8 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-ink px-6 font-mono text-xs font-black uppercase tracking-[0.1em] transition active:translate-y-0.5 ${
          isPopular
            ? "bg-accent text-ink shadow-[0_4px_0_var(--color-primary-glow)] hover:bg-primary-foreground"
            : "bg-ink text-ink-foreground shadow-[0_4px_0_var(--color-primary)] hover:bg-primary"
        }`}
      >
        <MessageCircle className="size-4" />
        {plan.ctaLabel}
        <ArrowUpRight className="size-4" />
      </a>
    </article>
  );
}
