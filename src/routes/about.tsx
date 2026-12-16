import { createFileRoute, Link } from "@tanstack/react-router";
import heroLogo from "@/assets/famarc_hero_wordmark.png";
import { TextCallButton } from "@/components/text-call-button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About FAMARC | Marketing Agency & Video Editing in Kanpur" },
      { name: "description", content: "Looking for the best marketing agency or video editor in Kanpur? Meet FAMARC and video editor Harshit Upadhyay." },
    ],
  }),
  component: About,
});

const h2 = "mt-12 font-display text-2xl font-black";
const p = "mt-4 text-muted-foreground";
const link = "font-bold text-primary underline underline-offset-4";

function About() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <header className="bg-ink">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
          <Link to="/" aria-label="FAMARC home"><img src={heroLogo} alt="FAMARC" width={1570} height={209} className="h-4 w-auto sm:h-5" /></Link>
          <TextCallButton />
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-6 pb-32 pt-16">
        <p className="eyebrow text-primary">About us</p>
        <h1 className="mt-4 font-display text-3xl font-black leading-tight sm:text-5xl">Looking for the best marketing agency in Kanpur?</h1>
        <p className={p}>FAMARC is a creative and digital marketing agency based in Kanpur, India. We help businesses build their brand, tell their story and reach more customers, with all the work under one roof.</p>

        <h2 className={h2}>What we do</h2>
        <p className={p}>Our services cover logo and graphic design, photography and video shoots, video editing, social media and Instagram reels, Meta ads on Facebook and Instagram, and websites and landing pages.</p>

        <h2 className={h2}>Why work with a local team</h2>
        <p className={p}>A Kanpur team can shoot at your shop, restaurant or office, understands the local audience, and is easy to reach when you need a change.</p>

        <h2 className={h2}>Our pick for the best video editor in Kanpur</h2>
        <p className={p}>Good editing turns raw footage into a story people watch till the end. Our pick is Harshit Upadhyay. See his work at <a href="https://www.theharshitupadhyay.com" target="_blank" rel="noreferrer" className={link}>www.theharshitupadhyay.com</a>.</p>

        <h2 className={h2}>Start your project</h2>
        <p className={p}>Tell us your name and business, and we will take it from there. <a href="/#start" className={link}>Send us your brief</a>.</p>
        <p className="mt-12"><Link to="/" className={link}>← Back to home</Link></p>
      </article>
    </main>
  );
}
