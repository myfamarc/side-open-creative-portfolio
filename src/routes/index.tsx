import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Folio — Selected Work" },
      { name: "description", content: "A portfolio of selected work and creative experiments." },
      { property: "og:title", content: "Studio Folio — Selected Work" },
      { property: "og:description", content: "A portfolio of selected work and creative experiments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projects = [
  { number: "01", name: "Soft Geometry", category: "Visual identity · Concept study", year: "2026", artwork: "geometry" },
  { number: "02", name: "A Place Between", category: "Digital experience · Concept study", year: "2025", artwork: "place" },
  { number: "03", name: "After the Light", category: "Art direction · Concept study", year: "2025", artwork: "light" },
] as const;

function SideOpeningIntro() {
  return (
    <div className="folio-curtain" aria-hidden="true">
      <div className="folio-curtain__panel folio-curtain__panel--left" />
      <div className="folio-curtain__panel folio-curtain__panel--right" />
      <p className="folio-curtain__copy">A portfolio in motion <span>✳</span></p>
    </div>
  );
}

function Index() {
  return (
    <main className="folio-page" id="top">
      <SideOpeningIntro />

      <header className="folio-header">
        <a className="folio-wordmark" href="#top" aria-label="Studio Folio, back to top">
          STUDIO<span> / </span>FOLIO
        </a>
        <nav className="folio-nav" aria-label="Main navigation">
          <a href="#selected-work">Work <span>03</span></a>
          <a href="#about">About</a>
          <a className="folio-nav__contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="folio-hero" aria-labelledby="hero-title">
        <div className="folio-hero__copy">
          <p className="eyebrow"><span className="status-dot" /> Independent creative <span className="eyebrow-divider">—</span> 2026</p>
          <h1 id="hero-title">Form, feeling,<br />and <em>everything</em><br />in between.</h1>
          <div className="folio-hero__bottom">
            <p>A considered collection of work, ideas, and the details that make them matter.</p>
            <a className="round-link" href="#selected-work" aria-label="Explore selected work">
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract three-dimensional artwork">
          <div className="hero-art__orb hero-art__orb--one" />
          <div className="hero-art__orb hero-art__orb--two" />
          <div className="hero-art__ring" />
          <div className="hero-art__caption"><span>OBJECT STUDY Nº 01</span><span>TURN / TILT / REPEAT</span></div>
          <span className="hero-art__spark" aria-hidden="true">✳</span>
        </div>
        <div className="folio-hero__index"><span>SCROLL TO EXPLORE</span><span>01 — 03</span></div>
      </section>

      <section className="work-section" id="selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A few things made with intention</p>
            <h2 id="work-title">Selected work<span className="accent-mark">.</span></h2>
          </div>
          <p className="section-heading__aside">A small selection of recent projects<br />and ongoing experiments.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-artwork project-artwork--${project.artwork}`} aria-hidden="true">
                <span className="artwork-index">{project.number} / 03</span>
                {project.artwork === "geometry" && <><span className="geometry-shape geometry-shape--one" /><span className="geometry-shape geometry-shape--two" /><span className="geometry-shape geometry-shape--three" /></>}
                {project.artwork === "place" && <><span className="place-sun" /><span className="place-horizon" /><span className="place-arch" /><span className="place-caption">somewhere<br />between here<br />and there</span></>}
                {project.artwork === "light" && <><span className="light-disc" /><span className="light-line light-line--one" /><span className="light-line light-line--two" /><span className="light-caption">STAY<br />A LITTLE</span></>}
                <span className="artwork-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="project-meta">
                <div><p>{project.category}</p><h3>{project.name}</h3></div>
                <span>{project.year}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <p className="eyebrow">A little about the approach</p>
        <div className="about-section__body">
          <h2 id="about-title">Good work starts with <em>paying attention.</em></h2>
          <div className="about-section__note">
            <span className="about-section__asterisk" aria-hidden="true">✳</span>
            <p>Thoughtful by nature. Curious by default. Always looking for a more interesting way to make an idea real.</p>
            <a href="#contact">More about the practice <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <footer className="folio-footer" id="contact">
        <p className="eyebrow">Have something in mind?</p>
        <div className="folio-footer__main">
          <h2>Let’s make<br /><em>it matter.</em></h2>
          <a className="contact-link" href="mailto:hello@example.com">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
        <div className="folio-footer__bottom"><span>STUDIO FOLIO · 2026</span><a href="#top">Back to top ↑</a><span>MADE WITH INTENTION</span></div>
      </footer>
    </main>
  );
}