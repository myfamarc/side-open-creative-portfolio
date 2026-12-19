import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Are domain and hosting included in website pricing?",
    a: "Domain and hosting are billed separately at actual cost in your own name, so you always have 100% ownership and control of your website.",
  },
  {
    q: "How does the 50/50 split work for Meta Ads?",
    a: "On our Starter (₹10,499) and Growth (₹14,999) Meta Ads packs, 50% goes directly to ad spend on Meta and 50% covers campaign management, data analysis, targeting, and optimisation.",
  },
  {
    q: "What is the minimum realistic budget for Meta Ads results?",
    a: "On the ₹10,499 Starter pack, about ₹5,250 goes directly toward ad spend (roughly ₹175/day over a month). That is ideal for testing and initial local leads. For faster scaling, book an Online Video Meeting for a custom quote.",
  },
  {
    q: "What are the payment terms?",
    a: "For websites, logo design, and shoot packages: 50% advance to start and 50% on final delivery before launch. Monthly plans are billed at the start of each month.",
  },
  {
    q: "Is there a long-term contract or lock-in?",
    a: "No long-term lock-in. You can start with a single pack or monthly plan and scale up or pause whenever it makes sense for your business.",
  },
  {
    q: "How many revisions are included?",
    a: "Landing Pages include 2 rounds of revisions, Business Websites include 3 rounds, and logo/design packs include clearly defined concept & revision rounds listed on each plan card.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative z-10 border-t border-border bg-secondary py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="eyebrow text-primary">FAQ</p>
          <h2 id="faq-heading" className="mt-3 font-display text-3xl font-black uppercase leading-tight text-ink sm:text-5xl">
            Common <span className="text-primary">questions.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground sm:text-base">
            Clear answers before you start. Still unsure? Book a free Online Video Meeting with Our Expert.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-[4px_4px_0_var(--color-primary)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-sm font-bold leading-snug text-ink sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
