import { useEffect, useRef } from "react";
import { ArrowUpRight, Clapperboard, Globe, Megaphone, Palette, Smartphone } from "lucide-react";

const ICONS = [Palette, Clapperboard, Smartphone, Megaphone, Globe];
const REASONS = [
  ["All under one roof", "Brand, shoot, content, ads and web with one team."],
  ["Local Kanpur team", "We shoot at your place and know your audience."],
  ["Shoot to ads", "The same team makes the content and runs the campaign."],
  ["Quick replies", "Talk to us on WhatsApp and get a clear answer fast."],
];

type Item = { n: string; title: string; blurb: string };

export function ExpertisePath({ services, onSelect }: { services: Item[]; onSelect: (index: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);

  // The coloured line draws itself as the section scrolls past.
  useEffect(() => {
    const el = box.current;
    const path = line.current;
    if (!el || !path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.style.strokeDashoffset = "0";
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height));
      path.style.strokeDashoffset = String(1 - progress);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="expertise" className="overflow-hidden bg-secondary py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div data-reveal>
          <p className="eyebrow text-primary">Why FAMARC</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-black leading-tight sm:text-6xl">We are the best fit for <span className="text-primary">your brand.</span></h2>
        </div>
        <ul data-reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(([title, text]) => (
            <li key={title} className="rounded-3xl bg-white p-6 transition duration-300 hover:-translate-y-1.5">
              <p className="font-display text-xl font-black">{title}</p>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-28">
          <p className="eyebrow text-primary">Our expertise</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">What we do <span className="text-primary">best.</span></h2>
        </div>

        <div ref={box} className="relative mt-16">
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full md:block">
            {["", "text-primary"].map((cls, i) => (
              <path key={i} ref={i ? line : undefined} pathLength={1} strokeDasharray={i ? 1 : undefined} strokeDashoffset={i ? 1 : undefined}
                d="M 50 0 C 92 6, 92 16, 50 20 S 8 34, 50 40 S 92 54, 50 60 S 8 74, 50 80 S 92 94, 50 100"
                fill="none" stroke="currentColor" strokeWidth={10} strokeLinecap="round" vectorEffect="non-scaling-stroke"
                className={i ? "text-primary" : "text-primary/15"} />
            ))}
          </svg>
          <ol className="relative grid gap-16 md:gap-28">
            {services.map((s, i) => {
              const Icon = ICONS[i % ICONS.length]!;
              return (
                <li key={s.n} data-reveal className={`flex ${i % 2 ? "md:justify-end" : "md:justify-start"}`}>
                  <button type="button" onClick={() => onSelect(i)} className="group max-w-md rounded-3xl bg-white/90 p-6 text-left backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <span className="font-mono text-sm font-bold text-primary">{s.n}</span>
                    <span className="mt-3 flex items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground transition group-hover:rotate-12"><Icon className="size-6" /></span>
                      <span className="font-display text-3xl font-black uppercase leading-none sm:text-4xl">{s.title}</span>
                    </span>
                    <span className="mt-4 block text-muted-foreground">{s.blurb}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold text-primary">Enquire <ArrowUpRight className="size-4 transition group-hover:rotate-45" /></span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
