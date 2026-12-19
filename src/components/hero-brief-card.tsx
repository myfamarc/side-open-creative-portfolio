import { useState } from "react";
import { Calendar, MessageCircle, Send, Sparkles, Video } from "lucide-react";
import { MEET_SLOTS } from "@/lib/pricing-data";
import { sendLeadBackup } from "@/lib/lead-backup";
import { buildGoogleMeetLink, buildWhatsAppLink } from "@/lib/whatsapp";

const HERO_SERVICES = ["Website", "Meta Ads", "Reels / Edit", "Branding", "Video Shoot", "Social Media"];

export function HeroBriefCard({ photoUrl }: { photoUrl: string }) {
  const [mode, setMode] = useState<"brief" | "meet">("brief");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [picked, setPicked] = useState<string[]>(["Website"]);
  const [slot, setSlot] = useState(MEET_SLOTS[0]!);

  const toggle = (item: string) =>
    setPicked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const ready = name.trim().length > 0 && business.trim().length > 0;

  return (
    <div className="animate-rise [animation-delay:280ms] relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-2.5 rotate-2 rounded-[2rem] bg-brand opacity-90" aria-hidden="true" />
      <div className="relative rounded-[1.85rem] border-2 border-ink-foreground/20 bg-ink/95 p-5 text-ink-foreground shadow-2xl backdrop-blur-md sm:p-6">
        {/* Top studio strip with FAMARC real photo */}
        <div className="flex items-center gap-3.5 border-b border-ink-foreground/12 pb-4">
          <img
            src={photoUrl}
            alt="FAMARC studio team"
            width={64}
            height={64}
            className="size-12 shrink-0 rounded-xl border border-ink-foreground/25 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              <span className="size-2 animate-pulse rounded-full bg-accent" /> Our team will reach you soon
            </p>
            <p className="truncate font-display text-sm font-black sm:text-base">
              Start Your Project
            </p>
          </div>
          <span className="hidden rounded-full bg-accent px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-wider text-ink sm:inline-flex">
            <Sparkles className="mr-1 size-3" /> Free Call
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-1">
          <button
            type="button"
            onClick={() => setMode("brief")}
            aria-pressed={mode === "brief"}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${
              mode === "brief"
                ? "bg-primary text-primary-foreground shadow"
                : "text-ink-foreground/70 hover:text-ink-foreground"
            }`}
          >
            <MessageCircle className="size-3.5" /> Quick Brief
          </button>
          <button
            type="button"
            onClick={() => setMode("meet")}
            aria-pressed={mode === "meet"}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${
              mode === "meet"
                ? "bg-accent text-ink shadow"
                : "text-ink-foreground/70 hover:text-ink-foreground"
            }`}
          >
            <Video className="size-3.5" /> Online Video Meeting
          </button>
        </div>

        {/* Interactive Form */}
        <form
          className="mt-4 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready) return;
            sendLeadBackup({ form: "hero-card", mode, name, business, services: picked, slot: mode === "meet" ? slot : undefined });
            const url =
              mode === "meet"
                ? buildGoogleMeetLink({ name, business, slot, services: picked })
                : buildWhatsAppLink({ name, business, services: picked });
            window.open(url, "_blank", "noopener,noreferrer");
          }}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              aria-label="Your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name *"
              className="w-full rounded-xl border border-ink-foreground/20 bg-ink-foreground/8 px-3.5 py-2.5 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-hidden focus:border-accent"
            />
            <input
              aria-label="Business name or city"
              required
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="Business / City *"
              className="w-full rounded-xl border border-ink-foreground/20 bg-ink-foreground/8 px-3.5 py-2.5 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-hidden focus:border-accent"
            />
          </div>

          {/* Service Pills */}
          <div>
            <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-foreground/60">
              {mode === "meet" ? "What should we discuss?" : "Select services"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HERO_SERVICES.map((item) => {
                const active = picked.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(item)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? "border-accent bg-accent text-ink"
                        : "border-ink-foreground/20 bg-ink-foreground/5 text-ink-foreground/80 hover:border-ink-foreground/50"
                    }`}
                  >
                    {active ? "✓ " : ""}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slot Picker for Online Video Meeting mode */}
          {mode === "meet" && (
            <div>
              <p className="mb-1.5 inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                <Calendar className="size-3" /> Preferred Meet Slot (Free 20 min)
              </p>
              <div className="grid gap-1.5">
                {MEET_SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={slot === s}
                    onClick={() => setSlot(s)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      slot === s
                        ? "border-accent bg-accent/18 text-accent"
                        : "border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/75 hover:border-ink-foreground/35"
                    }`}
                  >
                    {slot === s ? "● " : "○ "}
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!ready}
            className={`mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 font-mono text-xs font-black uppercase tracking-[0.1em] transition disabled:opacity-45 ${
              mode === "meet"
                ? "bg-accent text-ink shadow-[0_4px_0_var(--color-primary-glow)] enabled:hover:bg-ink-foreground"
                : "bg-primary text-primary-foreground shadow-[0_4px_0_var(--color-accent)] enabled:hover:bg-primary-glow"
            }`}
          >
            {mode === "meet" ? (
              <>
                <Video className="size-4" /> Book Free Video Meeting
              </>
            ) : (
              <>
                <Send className="size-4" /> Send Brief on WhatsApp
              </>
            )}
          </button>
          <p className="text-center font-mono text-[10px] text-ink-foreground/50">
            No spam · Opens directly in WhatsApp
          </p>
        </form>
      </div>
    </div>
  );
}
