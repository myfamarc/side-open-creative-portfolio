import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MessageCircle, Phone } from "lucide-react";
import { buildChatLink, WHATSAPP_PRIMARY } from "@/lib/whatsapp";

/** Sits in the header, then portals to document.body bottom-right once the header scrolls away. */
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

  const buttonNode = (
    <div key={String(floating)} className={floating ? "animate-rise fixed bottom-5 right-5 z-[9999]" : "relative z-[9999]"}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`inline-flex h-10 w-40 items-center justify-center gap-2 rounded-full border text-sm font-extrabold shadow-xl transition hover:scale-105 active:scale-95 ${
          floating
            ? "border-primary-foreground/25 bg-primary text-primary-foreground shadow-primary/40 hover:bg-primary-glow"
            : "border-primary/20 bg-white text-primary"
        }`}
      >
        <MessageCircle className="size-4" /> Text/Call Us!
      </button>
      {open && (
        <div className={`absolute right-0 z-[9999] w-48 rounded-2xl border border-border bg-white p-2 text-foreground shadow-2xl ${floating ? "bottom-12" : "top-12"}`}>
          <a href={buildChatLink(WHATSAPP_PRIMARY)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={option}><MessageCircle className="size-4 text-primary" /> Text on WhatsApp</a>
          <a href={`tel:+${WHATSAPP_PRIMARY}`} onClick={() => setOpen(false)} className={option}><Phone className="size-4 text-primary" /> Call us</a>
        </div>
      )}
    </div>
  );

  return (
    <div ref={slot} className="h-10 w-40 shrink-0">
      {floating && typeof document !== "undefined" ? createPortal(buttonNode, document.body) : buttonNode}
    </div>
  );
}
