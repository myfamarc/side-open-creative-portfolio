import { useState } from "react";
import { ArrowUpRight, MessageCircle, Sparkles, Video } from "lucide-react";
import { buildGoogleMeetLink, buildPricingLink } from "@/lib/whatsapp";

const BIZ_TYPES = ["Local Shop / Cafe", "Service Business", "E-Commerce / D2C", "Personal Brand", "Other"];
const GOALS = ["More Leads", "Launch a Website", "Better Reels & Videos", "Complete Brand Setup", "Other"];
const BUDGETS = ["Under ₹8,000", "₹8,000 - ₹15,000", "₹15,000+"];

function getRecommendation(goal: string, budget: string) {
  if (goal === "Other") {
    return {
      plan: "Custom Brand Plan",
      price: "Tailored quote",
      why: "Tell us your exact requirement on WhatsApp or a free Online Video Meeting and we will scope the best plan for you.",
    };
  }
  if (goal === "Launch a Website") {
    return budget === "Under ₹8,000"
      ? { plan: "Landing Page", price: "₹4,999 one-time", why: "Fast single-page site designed to turn visitors into WhatsApp leads." }
      : budget === "₹8,000 - ₹15,000"
        ? { plan: "Business Website", price: "₹8,999 one-time", why: "Up to 6 custom pages with SEO & Meta Pixel ready." }
        : { plan: "Custom / E-Commerce", price: "₹14,999 one-time", why: "Full online store or custom build with payment gateway." };
  }
  if (goal === "Better Reels & Videos") {
    return budget === "Under ₹8,000"
      ? { plan: "3 Videos Pack (₹3,499) / 7 Videos Pack (₹7,499)", price: "₹3,499 - ₹7,499", why: "Shoot plus crisp vertical edits ready for Reels and ads." }
      : budget === "₹8,000 - ₹15,000"
        ? { plan: "Social Media Management", price: "₹8,999 - ₹11,999/mo", why: "Consistent monthly videos and carousels handled for you." }
        : { plan: "Growth & Revamp Pack", price: "₹15,999 - ₹25,999", why: "Profile revamp, content strategy, videos, carousels & 3 campaigns." };
  }
  if (goal === "Complete Brand Setup") {
    return budget === "Under ₹8,000"
      ? { plan: "Standard Logo", price: "₹3,999 one-time", why: "SVG logo, concept, colour palette and font pairing." }
      : { plan: "Complete Brand Suite + Landing Page", price: "₹10,999 + ₹4,999", why: "Full brand guide PDF, logo suite, templates and a launch-ready page." };
  }
  return budget === "Under ₹8,000"
    ? { plan: "Landing Page + Social Starter", price: "₹4,999+", why: "Start with a high-converting page and basic reach before scaling ads." }
    : budget === "₹8,000 - ₹15,000"
      ? { plan: "Starter Meta Ads", price: "₹10,499 (50% ad / 50% fee)", why: "Data-driven campaigns built to reach the right audience without guesswork." }
      : { plan: "Growth Meta Ads + Business Website", price: "₹14,999 + ₹8,999", why: "Best combo for high-intent leads, retargeting and faster conversions." };
}

export function PlanQuiz() {
  const [biz, setBiz] = useState(BIZ_TYPES[0]!);
  const [customBiz, setCustomBiz] = useState("");
  const [goal, setGoal] = useState(GOALS[0]!);
  const [customGoal, setCustomGoal] = useState("");
  const [budget, setBudget] = useState(BUDGETS[1]!);

  const rec = getRecommendation(goal, budget);
  const finalBiz = biz === "Other" ? (customBiz.trim() || "Other business") : biz;
  const finalGoal = goal === "Other" ? (customGoal.trim() || "Custom goal") : goal;

  return (
    <section
      id="finder"
      aria-labelledby="finder-heading"
      className="relative z-10 border-t border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 rounded-[2rem] border-2 border-ink bg-secondary p-6 shadow-[7px_7px_0_var(--color-ink)] sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <div>
              <p className="eyebrow text-primary">3-Tap Plan Finder</p>
              <h2
                id="finder-heading"
                className="mt-2 font-display text-2xl font-black uppercase leading-tight text-ink sm:text-4xl"
              >
                Not sure what you need?
              </h2>
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                1. Your Business Type
              </p>
              <div className="flex flex-wrap gap-2">
                {BIZ_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={biz === item}
                    onClick={() => setBiz(item)}
                    className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                      biz === item
                        ? "border-ink bg-ink text-ink-foreground"
                        : "border-ink/20 bg-card text-ink hover:border-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {biz === "Other" && (
                <input
                  value={customBiz}
                  onChange={(e) => setCustomBiz(e.target.value)}
                  placeholder="Type your business type (e.g. Clinic, Real Estate, Coaching)..."
                  aria-label="Custom business type"
                  className="mt-3 w-full max-w-md rounded-xl border-2 border-ink/25 bg-card px-4 py-2.5 text-sm font-medium text-ink outline-hidden focus:border-primary"
                />
              )}
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                2. Your Main Goal
              </p>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={goal === item}
                    onClick={() => setGoal(item)}
                    className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                      goal === item
                        ? "border-ink bg-primary text-primary-foreground"
                        : "border-ink/20 bg-card text-ink hover:border-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {goal === "Other" && (
                <input
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder="Type what you want to achieve..."
                  aria-label="Custom main goal"
                  className="mt-3 w-full max-w-md rounded-xl border-2 border-ink/25 bg-card px-4 py-2.5 text-sm font-medium text-ink outline-hidden focus:border-primary"
                />
              )}
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                3. Starting Budget
              </p>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={budget === item}
                    onClick={() => setBudget(item)}
                    className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition ${
                      budget === item
                        ? "border-ink bg-accent text-ink"
                        : "border-ink/20 bg-card text-ink hover:border-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Instant Recommendation Result Card */}
          <div className="rounded-[1.75rem] border-2 border-ink bg-ink p-6 text-ink-foreground shadow-[6px_6px_0_var(--color-primary)] sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-ink">
              <Sparkles className="size-3.5" /> Best Match For You
            </span>
            <h3 className="mt-4 font-display text-2xl font-black leading-tight text-ink-foreground">
              {rec.plan}
            </h3>
            <p className="mt-2 font-mono text-sm font-bold text-accent">{rec.price}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-foreground/75">{rec.why}</p>
            <p className="mt-3 rounded-xl bg-ink-foreground/8 px-3 py-2 font-mono text-[10px] text-ink-foreground/70">
              For: {finalBiz} · Goal: {finalGoal}
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={buildPricingLink(rec.plan, `${rec.price} | For: ${finalBiz}, Goal: ${finalGoal}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-accent px-5 font-mono text-xs font-black uppercase tracking-[0.1em] text-ink transition hover:bg-ink-foreground"
              >
                <MessageCircle className="size-4" /> Get This Plan <ArrowUpRight className="size-4" />
              </a>
              <a
                href={buildGoogleMeetLink({ services: [rec.plan], budget, goals: [finalGoal], businessDetails: finalBiz })}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink-foreground/25 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink-foreground transition hover:border-accent hover:text-accent"
              >
                <Video className="size-3.5" /> Discuss on Video Meeting
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
