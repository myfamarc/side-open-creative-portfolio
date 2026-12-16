import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildChatLink, WHATSAPP_PRIMARY } from "@/lib/whatsapp";

/** Sits in the header, then moves to the bottom right once the header scrolls away. */
export function TextCallButton() {
  const slot = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!slot.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setFloating(!entry!.isIntersecting);
      setOpen(false);
    });
    observer.observe(slot.current);
    return () => observer.disconnect();
  }, []);

  const option = "flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold hover:bg-secondary";

  return (
    <div ref={slot} className="h-10 w-40 shrink-0">
      <div key={String(floating)} className={floating ? "animate-rise fixed bottom-5 right-5 z-40" : "relative z-40"}>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="inline-flex h-10 w-40 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white text-sm font-extrabold text-primary shadow-xl transition hover:scale-105 active:scale-95">
          <MessageCircle className="size-4" /> Text/Call Us!
        </button>
        {open && (
          <div className={`absolute right-0 w-48 rounded-2xl border border-border bg-white p-2 text-foreground shadow-2xl ${floating ? "bottom-12" : "top-12"}`}>
            <a href={buildChatLink(WHATSAPP_PRIMARY)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={option}><MessageCircle className="size-4 text-primary" /> Text on WhatsApp</a>
            <a href={`tel:+${WHATSAPP_PRIMARY}`} onClick={() => setOpen(false)} className={option}><Phone className="size-4 text-primary" /> Call us</a>
          </div>
        )}
      </div>
    </div>
  );
}
