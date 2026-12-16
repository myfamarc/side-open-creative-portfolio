const CARDS = [
  { title: "We look into your business", text: "Our expert studies what you do today." },
  { title: "We tell you what's lacking", text: "See the gaps that are holding you back." },
  { title: "We listen to your problem", text: "Share what is bothering you, 1:1." },
  { title: "We guide you", text: "Get clear next steps for your business." },
];

export function GuideWindow() {
  return (
    <div className="text-neutral-900">
      <p className="eyebrow font-bold text-primary">1:1 guidance call with our expert</p>
      <h3 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">Our Expert Will Guide You</h3>
      <div className="mt-6 h-96 overflow-hidden motion-reduce:overflow-y-auto">
        <div className="animate-marquee-up hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={copy === 1 ? "motion-reduce:hidden" : ""}>
              {CARDS.map((card, i) => (
                <li key={card.title} className="pb-4">
                  <div className="rounded-3xl bg-white p-6">
                    <span className="font-mono text-base font-bold text-primary">0{i + 1}</span>
                    <p className="mt-2 font-display text-2xl font-black leading-snug">{card.title}</p>
                    <p className="mt-2 text-lg text-neutral-700">{card.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="mt-4 text-lg font-bold">Fill the form to get your 1:1 guidance call.</p>
    </div>
  );
}
