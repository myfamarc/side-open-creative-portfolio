import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildGuidanceLink } from "@/lib/whatsapp";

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
    <div className="mt-8 rounded-[2rem] bg-neutral-800 p-6 text-white shadow-2xl sm:p-8">
      <p className="eyebrow text-accent">1:1 guidance call with our expert</p>
      <h3 className="mt-3 font-display text-2xl font-black">Our Expert Will Guide You</h3>
      <div className="mt-6 min-h-40">
        <div key={index} className="animate-pop rounded-2xl bg-white p-5 text-neutral-900">
          <span className="font-mono text-xs font-bold text-primary">0{index + 1}</span>
          <p className="mt-2 font-display text-lg font-bold">{card.title}</p>
          <p className="mt-2 text-sm text-neutral-700">{card.text}</p>
        </div>
      </div>
      <div aria-hidden className="mt-4 flex gap-2">
        {CARDS.map((c, i) => (
          <span key={c.title} className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-accent" : "w-2 bg-white/30"}`} />
        ))}
      </div>
      <a href={buildGuidanceLink()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-primary-foreground transition hover:scale-105">
        <MessageCircle className="size-4" /> Book your 1:1 call
      </a>
    </div>
  );
}
