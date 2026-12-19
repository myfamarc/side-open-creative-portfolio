const CARDS = [
  {
    n: "01",
    title: "We look into your business",
    text: "Our expert studies what you do today.",
    style: "bg-white text-neutral-900 border-2 border-primary/20 shadow-md",
    num: "text-primary bg-secondary",
    sub: "text-neutral-600",
  },
  {
    n: "02",
    title: "We tell you what's lacking",
    text: "See the gaps that are holding you back.",
    style: "bg-accent text-ink border-2 border-ink shadow-[4px_4px_0_var(--color-ink)]",
    num: "text-accent bg-ink",
    sub: "text-ink/80",
  },
  {
    n: "03",
    title: "We listen to your problem",
    text: "Share what is bothering you, 1 on 1.",
    style: "bg-brand text-primary-foreground border-2 border-ink shadow-[4px_4px_0_var(--color-primary)]",
    num: "text-ink bg-accent",
    sub: "text-primary-foreground/85",
  },
  {
    n: "04",
    title: "We guide you",
    text: "Get clear next steps for your business.",
    style: "bg-ink text-ink-foreground border-2 border-ink shadow-[4px_4px_0_var(--color-accent)]",
    num: "text-ink bg-accent",
    sub: "text-ink-foreground/75",
  },
];

export function GuideWindow() {
  return (
    <div className="text-neutral-900">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-3.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-primary">
        <span className="size-2 animate-pulse rounded-full bg-primary" /> Free Online Video Meeting with Our Expert
      </span>
      <h3 className="mt-4 font-display text-3xl font-black leading-tight sm:text-4xl">
        Our Expert Will <span className="text-primary">Guide You.</span>
      </h3>
      <div className="mt-6 h-96 overflow-hidden motion-reduce:overflow-y-auto">
        <div className="animate-marquee-up hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={copy === 1 ? "motion-reduce:hidden" : ""}>
              {CARDS.map((card) => (
                <li key={card.title} className="pb-4">
                  <div className={`rounded-3xl p-5 sm:p-6 ${card.style}`}>
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-xs font-black ${card.num}`}>
                      {card.n}
                    </span>
                    <p className="mt-3 font-display text-xl font-black leading-snug sm:text-2xl">{card.title}</p>
                    <p className={`mt-1.5 text-sm font-medium sm:text-base ${card.sub}`}>{card.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="mt-4 rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-accent sm:text-base">
        Fill the form to book your free Online Video Meeting.
      </p>
    </div>
  );
}
