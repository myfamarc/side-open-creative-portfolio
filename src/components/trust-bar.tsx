import { Clapperboard, Gauge, LineChart, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Clapperboard, title: "Kanpur Local Shoot Team", text: "On-location shoots at your shop, cafe or office", tone: "bg-ink text-accent" },
  { icon: LineChart, title: "Data-Driven Meta Ads", text: "No guesswork, real audience analysis", tone: "bg-primary text-primary-foreground" },
  { icon: ShieldCheck, title: "Transparent Pricing", text: "Clear rates with zero hidden fees", tone: "bg-accent text-ink" },
  { icon: Gauge, title: "Fast 5-7 Day Delivery", text: "Quick turnaround so you launch faster", tone: "bg-ink text-primary-glow" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Why businesses choose FAMARC"
      className="relative z-10 border-b border-border bg-card py-9"
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_ITEMS.map(({ icon: Icon, title, text, tone }) => (
          <div key={title} className="flex items-center gap-4">
            <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${tone}`}>
              <Icon className="size-5 stroke-[2]" />
            </span>
            <div>
              <p className="font-display text-xs font-black uppercase leading-snug text-ink sm:text-[13px]">
                {title}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
