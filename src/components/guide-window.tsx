import { useEffect, useState } from "react";

const CARDS = [
  { title: "We look into your business", text: "Our expert studies what you do today." },
  { title: "We tell you what's lacking", text: "See the gaps that are holding you back." },
  { title: "We listen to your problem", text: "Share what is bothering you, 1:1." },
  { title: "We guide you", text: "Get clear next steps for your business." },
];

export function GuideWindow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % CARDS.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  const card = CARDS[index]!;

  return (
    <div className="neon-card rounded-[2rem] border-2 border-primary bg-white p-6 text-neutral-900 sm:p-10">
      <p className="eyebrow font-bold text-primary">1:1 guidance call with our expert</p>
      <h3 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">Our Expert Will Guide You</h3>
      <div className="mt-8 min-h-64 sm:min-h-60">
        <div key={index} className="animate-pop neon-card rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8">
          <span className="font-mono text-base font-bold">0{index + 1}</span>
          <p className="mt-2 font-display text-2xl font-black leading-snug sm:text-3xl">{card.title}</p>
          <p className="mt-3 text-lg">{card.text}</p>
        </div>
      </div>
      <div aria-hidden className="mt-4 flex gap-2">
        {CARDS.map((c, i) => (
          <span key={c.title} className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-primary" : "w-2 bg-primary/25"}`} />
        ))}
      </div>
      <p className="mt-6 text-lg font-bold">Fill the form to get your 1:1 guidance call.</p>
    </div>
  );
}
