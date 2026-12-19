import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface ExpertiseService {
  n: string;
  title: string;
  blurb: string;
  items: string[];
}

interface StopConfig {
  leftWord: string;
  rightWord: string;
  xPercent: number;
  yPercent: number;
  tilt: "left" | "right";
  tag: string;
  tileTone: string;
  icon: "video" | "megaphone" | "browser";
  visual: "photo" | "ads" | "web";
}

// 3 flagship home services: Websites, Video Editing, Meta Ads
const STOP_CONFIGS: StopConfig[] = [
  {
    leftWord: "WEB",
    rightWord: "SITES",
    xPercent: 60,
    yPercent: 18,
    tilt: "right",
    tag: "Digital",
    tileTone: "bg-accent",
    icon: "browser",
    visual: "web",
  },
  {
    leftWord: "VIDEO",
    rightWord: "EDITING",
    xPercent: 38,
    yPercent: 50,
    tilt: "left",
    tag: "Production",
    tileTone: "bg-[#e5dcff]",
    icon: "video",
    visual: "photo",
  },
  {
    leftWord: "META",
    rightWord: "ADS",
    xPercent: 60,
    yPercent: 82,
    tilt: "right",
    tag: "Data-Driven",
    tileTone: "bg-accent",
    icon: "megaphone",
    visual: "ads",
  },
];

// Seamless curve: starts high above (tucked behind the Hero) and exits far below (tucked into Pricing)
// ViewBox: 0 0 1000 1200 -> stops at (600,216), (380,600), (600,984)
const WINDING_PATH = [
  "M 660 -320",
  "C 660 -120, 600 40, 600 216",
  "C 600 390, 380 420, 380 600",
  "C 380 780, 600 810, 600 984",
  "C 600 1160, 520 1320, 520 1560",
].join(" ");

function ServiceIcon({ kind }: { kind: StopConfig["icon"] }) {
  switch (kind) {
    case "video":
      return (
        <svg viewBox="0 0 48 48" className="size-8 text-ink sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="14" width="26" height="20" rx="5" fill="var(--color-card)" />
          <path d="m32 20 10-6v20l-10-6V20Z" fill="var(--color-primary)" />
          <polygon points="16,19 25,24 16,29" fill="var(--color-ink)" stroke="none" className="exp-icon-pulse" />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 48 48" className="size-8 text-ink sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 22v6a4 4 0 0 0 4 4h4l14 7V11l-14 7h-4a4 4 0 0 0-4 4Z" fill="var(--color-card)" />
          <path d="M16 32v8" />
          <path d="M36 18c2.6 2 2.6 10 0 12" className="exp-icon-wave" stroke="var(--color-primary)" />
          <path d="M40.5 14c4 4 4 16 0 20" className="exp-icon-wave exp-icon-wave-2" stroke="var(--color-primary)" />
        </svg>
      );
    case "browser":
      return (
        <svg viewBox="0 0 48 48" className="size-8 text-ink sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="9" width="38" height="28" rx="5" fill="var(--color-card)" />
          <path d="M5 17h38" />
          <circle cx="11" cy="13" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="16" cy="13" r="1.2" fill="currentColor" stroke="none" />
          <path d="M12 24h14M12 30h9" stroke="var(--color-primary)" />
          <path d="m28 24 10 5-4.5 1.8L31.5 36 28 24Z" fill="var(--color-accent)" stroke="currentColor" strokeWidth="2.2" className="exp-icon-cursor" />
        </svg>
      );
  }
}

function PreviewCardMedia({ visual, img, alt }: { visual: StopConfig["visual"]; img: string; alt: string }) {
  if (visual === "ads") {
    return (
      <div className="relative flex size-full flex-col justify-between overflow-hidden bg-ink p-3.5 text-ink-foreground">
        <div className="absolute -left-6 -top-6 size-24 rounded-full bg-primary/45 blur-2xl" />
        <div className="relative flex items-center justify-between pt-5">
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-ink-foreground/60">Meta Ads</span>
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] font-black text-ink">DATA</span>
        </div>
        <div className="relative grid grid-cols-5 items-end gap-1.5 pt-2">
          {[32, 48, 42, 68, 92].map((h, i) => (
            <div
              key={h}
              className={`rounded-t-md ${i === 4 ? "bg-accent" : "bg-primary-glow/75"}`}
              style={{ height: `${Math.round(h * 0.56)}px` }}
            />
          ))}
        </div>
        <div className="relative flex items-baseline justify-between border-t border-ink-foreground/10 pt-2">
          <span className="font-mono text-[9px] uppercase text-ink-foreground/60">Leads</span>
          <span className="font-display text-xs font-black text-accent">High Intent</span>
        </div>
      </div>
    );
  }
  if (visual === "web") {
    return (
      <div className="relative flex size-full flex-col overflow-hidden bg-secondary p-3">
        <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-lg border-2 border-ink bg-card shadow-sm">
          <div className="flex items-center gap-1 border-b border-border bg-secondary px-2 py-1">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="size-1.5 rounded-full bg-ink/25" />
            <span className="ml-1.5 h-1.5 flex-1 rounded-full bg-border" />
          </div>
          <div className="grid flex-1 grid-cols-[1.3fr_1fr] gap-2 p-2">
            <div className="flex flex-col justify-center gap-1.5">
              <div className="h-2 w-4/5 rounded-sm bg-ink" />
              <div className="h-1.5 w-3/5 rounded-sm bg-primary/50" />
              <div className="mt-1 h-3 w-12 rounded-full bg-primary" />
            </div>
            <div className="rounded-md bg-brand p-1.5">
              <div className="size-full rounded-sm bg-accent/85" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  return <img src={img} alt={alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-110" />;
}

export function ExpertiseMap({
  services,
  previews,
  onSelect,
}: {
  services: ExpertiseService[];
  previews: string[];
  onSelect: (service: ExpertiseService) => void;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(2100);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  const [revealed, setRevealed] = useState<boolean[]>([true, false, false]);
  const stopRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      setRevealed([true, true, true]);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = mapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.92;
      const end = -rect.height + vh * 0.65;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0.22, Math.min(1, raw));
      setProgress(clamped);

      setRevealed((prev) => {
        const next = stopRefs.current.map((node, idx) => {
          if (idx === 0 || prev[idx]) return true;
          if (!node) return false;
          return node.getBoundingClientRect().top < vh * 0.92;
        });
        return next.every((v, i) => v === prev[i]) ? prev : next;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const drawOffset = pathLength * (1 - progress);
  const trailOffsets = [
    { delta: 0.09, opacity: 0.22 },
    { delta: 0.05, opacity: 0.45 },
  ];

  return (
    <section
      id="services"
      aria-labelledby="expertise-heading"
      className="exp-surface relative z-0 overflow-x-clip py-24 sm:py-28"
    >
      {/* Decorative soft ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-24 size-[28rem] rounded-full bg-primary/10 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-20 size-[26rem] rounded-full bg-accent/25 blur-[110px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header Row: Webnxt "WHAT WE DO" + uppercase kicker */}
        <div data-reveal className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">Our Expertise</p>
            <h2
              id="expertise-heading"
              className="mt-3 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
            >
              What we do<span className="text-primary">.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[0.72rem] font-medium uppercase leading-relaxed tracking-[0.1em] text-muted-foreground md:text-right">
            Websites, Video Editing &amp; Meta Ads built to turn attention into real business growth.
          </p>
        </div>

        {/* Desktop Staggered Winding Map (bleeds behind Hero above & Pricing below) */}
        <div ref={mapRef} className="relative mx-auto mt-10 hidden w-full max-w-[1160px] md:block md:aspect-[1000/1200]">
          {/* Winding SVG Path: overflow visible vertically so it flows behind Hero & into Pricing */}
          <svg
            viewBox="0 0 1000 1200"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
            aria-hidden="true"
          >
            {/* Ghost Track */}
            <path
              d={WINDING_PATH}
              stroke="var(--color-primary)"
              strokeOpacity="0.16"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Trailing glow segments */}
            {trailOffsets.map(({ delta, opacity }) => {
              const p = Math.min(1, progress + delta);
              return (
                <path
                  key={delta}
                  d={WINDING_PATH}
                  stroke="var(--color-primary-glow)"
                  strokeOpacity={opacity}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    strokeDasharray: pathLength,
                    strokeDashoffset: pathLength * (1 - p),
                  }}
                />
              );
            })}
            {/* Primary drawn path */}
            <path
              ref={pathRef}
              d={WINDING_PATH}
              stroke="var(--color-primary)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: pathLength,
                strokeDashoffset: drawOffset,
              }}
            />
          </svg>

          {/* 3 Flagship Stops */}
          <ol className="relative z-10 size-full">
            {services.slice(0, 3).map((service, index) => {
              const cfg = STOP_CONFIGS[index] ?? STOP_CONFIGS[0]!;
              const img = previews[index] ?? previews[0]!;
              const isRevealed = reducedMotion || Boolean(revealed[index]);

              return (
                <li
                  key={service.n}
                  ref={(node) => {
                    stopRefs.current[index] = node;
                  }}
                  className="exp-stop absolute -translate-x-1/2 -translate-y-1/2"
                  data-revealed={isRevealed ? "true" : "false"}
                  style={{
                    left: `${cfg.xPercent}%`,
                    top: `${cfg.yPercent}%`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(service)}
                    aria-label={`Enquire about ${service.title}`}
                    className="group relative flex flex-col items-center rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                  >
                    <span className="relative z-20 mb-1.5 rounded-full bg-background/90 px-2 py-0.5 font-mono text-xs font-bold tracking-[0.18em] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                      {service.n}
                    </span>

                    <div className="relative z-20 grid w-max grid-cols-[1fr_auto_1fr] items-center gap-4 lg:gap-6">
                      <span
                        className="exp-word exp-word-left text-right font-display font-black uppercase leading-[0.95] tracking-tight whitespace-nowrap"
                        style={{ fontSize: "clamp(1.3rem, 2.4vw, 2.4rem)" }}
                      >
                        {cfg.leftWord}
                      </span>

                      <span
                        className={`exp-tile relative z-20 grid size-16 shrink-0 place-items-center rounded-[22%] border-2 border-ink sm:size-20 ${cfg.tileTone}`}
                      >
                        <ServiceIcon kind={cfg.icon} />
                      </span>

                      <span
                        className="exp-word exp-word-right text-left font-display font-black uppercase leading-[0.95] tracking-tight whitespace-nowrap"
                        style={{ fontSize: "clamp(1.3rem, 2.4vw, 2.4rem)" }}
                      >
                        {cfg.rightWord}
                      </span>
                    </div>

                    <div className="exp-pair relative z-20 mt-5 flex items-center gap-4">
                      <div
                        className={`exp-clip relative aspect-[4/3] w-48 shrink-0 overflow-hidden rounded-[14px] border-2 border-ink bg-ink lg:w-56 ${
                          cfg.tilt === "left" ? "-rotate-[3deg]" : "rotate-[3deg]"
                        }`}
                      >
                        <PreviewCardMedia visual={cfg.visual} img={img} alt={service.title} />
                        <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-ink bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                          {cfg.tag}
                        </span>
                      </div>

                      <div
                        className={`exp-bubble max-w-[260px] rounded-[1.35rem] border-2 border-primary bg-card px-4 py-3.5 text-foreground shadow-[4px_4px_0_var(--color-secondary)] transition duration-300 group-hover:border-ink group-hover:shadow-[4px_4px_0_var(--color-ink)] lg:max-w-[290px] ${
                          cfg.tilt === "left" ? "rotate-[3deg]" : "-rotate-[3deg]"
                        }`}
                      >
                        <p className="text-[13px] font-semibold leading-[1.38] text-ink/90 lg:text-[14px]">
                          {service.blurb}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/80 pt-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                            {service.items.length} services
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink transition group-hover:text-primary">
                            Enquire <ArrowUpRight className="size-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile Stacked Vertical Timeline (< md) */}
        <div className="relative mt-12 md:hidden">
          <div className="absolute bottom-6 left-6 top-6 w-[3px] rounded-full bg-primary/20" aria-hidden="true">
            <div
              className="w-full rounded-full bg-primary transition-all duration-150"
              style={{ height: `${Math.max(20, Math.round(progress * 100))}%` }}
            />
          </div>
          <ol className="relative z-10 space-y-10 pl-14">
            {services.slice(0, 3).map((service, index) => {
              const cfg = STOP_CONFIGS[index] ?? STOP_CONFIGS[0]!;
              const img = previews[index] ?? previews[0]!;
              return (
                <li key={service.n} className="relative">
                  <span
                    className={`absolute -left-14 top-1 grid size-12 place-items-center rounded-[26%] border-2 border-ink shadow-[2px_2px_0_var(--color-ink)] ${cfg.tileTone} -rotate-6`}
                  >
                    <span className="scale-[0.65]">
                      <ServiceIcon kind={cfg.icon} />
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelect(service)}
                    aria-label={`Enquire about ${service.title}`}
                    className="group w-full rounded-[1.5rem] border-2 border-ink/15 bg-card p-4 text-left shadow-[4px_4px_0_var(--color-secondary)] transition active:translate-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-primary">
                        {service.n}
                      </span>
                      <span className="rounded-full border border-ink bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                        {cfg.tag}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-black uppercase leading-tight text-ink group-hover:text-primary">
                      {service.title}
                    </h3>

                    <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl border-2 border-ink bg-ink">
                      <PreviewCardMedia visual={cfg.visual} img={img} alt={service.title} />
                    </div>

                    <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">
                      {service.blurb}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                      Enquire on WhatsApp <ArrowUpRight className="size-3.5" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom CTA Pill linking to All Services & Pricing */}
        <div className="relative z-20 mt-16 flex justify-center md:mt-10">
          <a href="/pricing" className="exp-cta group">
            <span className="size-2.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
            <span className="exp-cta-label">
              <span>Explore All Services &amp; Pricing</span>
              <span aria-hidden="true">Explore All Services &amp; Pricing</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
