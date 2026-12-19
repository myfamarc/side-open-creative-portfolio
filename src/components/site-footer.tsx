import { ArrowUpRight, Instagram, Linkedin, MapPin, MessageCircle, Phone, Video, Facebook } from "lucide-react";
import footerLogoFile from "@/assets/famarc_footer_mark.png";
import { buildChatLink, buildGoogleMeetLink, WHATSAPP_DISPLAY, WHATSAPP_PRIMARY } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t-2 border-ink bg-secondary pb-28 pt-16 text-foreground md:pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.75fr_0.75fr_1.1fr] lg:items-start">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-4">
              <img
                src={footerLogoFile}
                alt="FAMARC"
                width={705}
                height={705}
                loading="lazy"
                className="size-16 rounded-2xl object-cover"
              />
              <div>
                <p className="font-display text-2xl font-black">FAMARC</p>
                <p className="eyebrow text-muted-foreground">Since 2026</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Creative &amp; digital growth agency helping brands scale with Video Editing, Data-Driven Meta Ads, Websites, Branding &amp; Social Media.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground/80">
              <MapPin className="size-3.5 text-primary" /> Kanpur, India · Serving Worldwide
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.instagram.com/famarc.in/"
                target="_blank"
                rel="noreferrer"
                aria-label="FAMARC on Instagram"
                className="grid size-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition hover:-translate-y-0.5 hover:border-ink hover:text-primary"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61596926972377"
                target="_blank"
                rel="noreferrer"
                aria-label="FAMARC on Facebook"
                className="grid size-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition hover:-translate-y-0.5 hover:border-ink hover:text-primary"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/famarc"
                target="_blank"
                rel="noreferrer"
                aria-label="FAMARC on LinkedIn"
                className="grid size-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition hover:-translate-y-0.5 hover:border-ink hover:text-primary"
              >
                <Linkedin className="size-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-muted-foreground">
              <li><a href="/#services" className="hover:text-ink">Video Editing &amp; Shoots</a></li>
              <li><a href="/pricing#meta-ads" className="hover:text-ink">Meta Ads Management</a></li>
              <li><a href="/pricing#websites" className="hover:text-ink">Websites &amp; Landing Pages</a></li>
              <li><a href="/pricing#logo-design" className="hover:text-ink">Logo &amp; Brand Design</a></li>
              <li><a href="/pricing#social-packages" className="hover:text-ink">Social Media Packages</a></li>
              <li><a href="/pricing#social-management" className="hover:text-ink">Social Management</a></li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-muted-foreground">
              <li><a href="/" className="hover:text-ink">Home</a></li>
              <li><a href="/#services" className="hover:text-ink">Our Expertise</a></li>
              <li><a href="/pricing" className="hover:text-ink">All Pricing</a></li>
              <li><a href="/pricing#custom-package" className="hover:text-ink">Custom Package</a></li>
              <li><a href="/#faq" className="hover:text-ink">FAQ</a></li>
              <li><a href="/about" className="hover:text-ink">About Us</a></li>
            </ul>
          </div>

          {/* Right Column: Single Primary WhatsApp + Call + Video Meeting */}
          <div className="rounded-[1.75rem] border-2 border-ink bg-ink p-6 text-ink-foreground shadow-[6px_6px_0_var(--color-primary)]">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              <span className="size-2 animate-pulse rounded-full bg-accent" /> Direct Chat
            </p>
            <p className="mt-2 font-display text-lg font-black leading-snug">
              Let's grow your brand.
            </p>
            <p className="mt-1.5 text-xs text-ink-foreground/70">
              Reach our team directly on WhatsApp or call {WHATSAPP_DISPLAY}.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={buildChatLink(WHATSAPP_PRIMARY)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-between rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-primary-foreground transition hover:translate-x-1 hover:bg-primary-glow"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="size-4" /> Chat on WhatsApp
                </span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={`tel:+${WHATSAPP_PRIMARY}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink-foreground/25 bg-ink-foreground/8 px-5 py-2.5 text-xs font-bold text-ink-foreground transition hover:border-accent hover:text-accent"
              >
                <Phone className="size-3.5" /> Call {WHATSAPP_DISPLAY}
              </a>
              <a
                href={buildGoogleMeetLink({})}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-accent bg-accent px-5 py-3 font-mono text-[11px] font-black uppercase tracking-[0.08em] text-ink transition hover:bg-ink-foreground"
              >
                <Video className="size-4" /> Free Video Meeting
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FAMARC · Kanpur, India · All rights reserved.</p>
          <div className="flex flex-wrap gap-5 font-medium">
            <a href="/pricing" className="font-bold text-primary hover:underline underline-offset-4">
              All Pricing
            </a>
            <a href="/about" className="font-bold text-primary hover:underline underline-offset-4">
              About us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
