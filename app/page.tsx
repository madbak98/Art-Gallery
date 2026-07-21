"use client";

import { useState } from "react";
import Link from "next/link";

type Work = {
  title: string;
  artist: string;
  year: string;
  medium: string;
  category: string;
  image: string;
  accent: string;
};

const works: Work[] = [
  {
    title: "A Room for Blue",
    artist: "Nadia Al-Sayegh",
    year: "2026",
    medium: "Oil on linen",
    category: "painting",
    image:
      "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85",
    accent: "#f14c3e",
  },
  {
    title: "Still / Moving",
    artist: "Luka Mirov",
    year: "2025",
    medium: "Pigment, steel, light",
    category: "sculpture",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85",
    accent: "#5564ff",
  },
  {
    title: "After Image 04",
    artist: "Maya Okafor",
    year: "2026",
    medium: "Archival pigment print",
    category: "photography",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85",
    accent: "#ffcf36",
  },
  {
    title: "Soft Collision",
    artist: "Jules Han",
    year: "2024",
    medium: "Textile, thread, wood",
    category: "object",
    image:
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=85",
    accent: "#b9d9d4",
  },
];

const sections = [
  { id: "opening", number: "00", label: "Opening" },
  { id: "now", number: "01", label: "On view" },
  { id: "artists", number: "02", label: "Artists" },
  { id: "archive", number: "03", label: "Archive" },
  { id: "visit", number: "04", label: "Visit" },
];

const routeLinks = [
  { number: "01", label: "Exhibitions", href: "/exhibitions" },
  { number: "02", label: "Artists", href: "/artists" },
  { number: "03", label: "Archive", href: "/archive" },
  { number: "04", label: "Visit", href: "/visit" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const filteredWorks =
    activeFilter === "all"
      ? works
      : works.filter((work) => work.category === activeFilter);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">
      <aside className="chapter-rail" aria-label="Page sections">
        <button className="rail-mark" onClick={() => scrollTo("opening")} aria-label="Back to top">
          M<span>/</span>24
        </button>
        <div className="rail-line" />
        <nav className="rail-nav">
          {sections.map((section) => (
            <button key={section.id} onClick={() => scrollTo(section.id)}>
              <span>{section.number}</span>
              {section.label}
            </button>
          ))}
        </nav>
        <div className="rail-bottom">IST / 2026</div>
      </aside>

      <header className="topbar">
        <button className="wordmark" onClick={() => scrollTo("opening")} aria-label="MUSE 24 home">
          MUSE <span>/</span> 24
        </button>
        <div className="topbar-status"><i /> Open today · 11—19</div>
        <button className="menu-trigger" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <b className={menuOpen ? "is-open" : ""}><em /><em /></b>
        </button>
      </header>

      {menuOpen && (
        <div className="menu-panel">
          <p className="eyebrow">MUSE / 24 — A contemporary art gallery</p>
          <div className="menu-links">
            {routeLinks.map((route) => (
              <Link key={route.href} href={route.href} onClick={() => setMenuOpen(false)}>
                <span>{route.number}</span>{route.label}
              </Link>
            ))}
            <button className="menu-home-link" onClick={() => scrollTo("opening")}><span>00</span>Home</button>
          </div>
          <div className="menu-footer"><span>Instagram ↗</span><span>Newsletter ↗</span><span>hello@muse24.art</span></div>
        </div>
      )}

      <section id="opening" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">A gallery for the living image</p>
          <h1>Look<br /><span>again.</span></h1>
          <p className="hero-intro">MUSE / 24 is a home for artists who make the familiar feel unfinished. New exhibitions, conversations, and works to take with you.</p>
          <button className="circle-link" onClick={() => scrollTo("now")} aria-label="Explore current exhibition">↓</button>
        </div>
        <div className="hero-art" aria-label="Abstract artwork detail" role="img">
          <div className="art-sun" />
          <div className="art-canvas"><span>01 / 04</span></div>
          <div className="art-shadow" />
          <p>Image studies for<br />a changing room</p>
        </div>
        <div className="hero-footer"><span>Curated in Istanbul</span><span>Scroll to enter</span><span>© MUSE / 24</span></div>
      </section>

      <section id="now" className="now-section section-pad">
        <div className="section-topline"><span>01 / On view</span><span>Spring exhibition · through 18.06.26</span></div>
        <div className="now-grid">
          <div className="now-title"><p className="eyebrow">Main exhibition</p><h2>Things<br /><i>in the</i><br />corner.</h2></div>
          <div className="now-visual">
            <img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1600&q=85" alt="Visitors moving through a contemporary gallery" />
            <Link className="visual-tag" href="/exhibitions"><span>↗</span><small>Enter exhibition</small></Link>
          </div>
          <div className="now-description"><p>What happens when an object refuses to sit quietly in the background? Six artists pull the overlooked into focus, making room for surprise, friction, and a little bit of light.</p><button className="text-link" onClick={() => setSelectedWork(works[0])}>Read the curatorial note <span>↗</span></button></div>
        </div>
      </section>

      <section id="artists" className="artists-section">
        <div className="section-pad artists-heading"><div className="section-topline"><span>02 / Artists</span><span>Six practices · one shared room</span></div><h2>People<br /><span>who make</span><br />space.</h2></div>
        <div className="artist-marquee" aria-label="Featured artists"><div className="marquee-track"><span>Jules Han</span><b>✳</b><span>Maya Okafor</span><b>✳</b><span>Nadia Al-Sayegh</span><b>✳</b><span>Luka Mirov</span><b>✳</b><span>Jules Han</span><b>✳</b><span>Maya Okafor</span><b>✳</b></div></div>
        <div className="artist-feature section-pad"><div className="artist-photo"><Link href="/artists/nadia-al-sayegh"><img src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1000&q=85" alt="Artwork by Nadia Al-Sayegh" /><span className="photo-number">02 — 06</span></Link></div><div className="artist-note"><p className="eyebrow">Artist focus</p><h3>Nadia<br /><i>Al-Sayegh</i></h3><p>“I want a painting to behave like a room you have just entered — familiar in its proportions, but impossible to map.”</p><Link className="text-link" href="/artists/nadia-al-sayegh">View artist profile <span>↗</span></Link></div></div>
      </section>

      <section id="archive" className="archive-section section-pad">
        <div className="section-topline"><span>03 / Archive</span><span>Selected works · 2024—2026</span></div>
        <div className="archive-intro"><h2>A closer<br /><i>look.</i></h2><p>A small record of the works we keep thinking about. Select a piece to see the details.</p></div>
        <div className="filter-row" role="group" aria-label="Filter archive works">
          {['all', 'painting', 'sculpture', 'photography', 'object'].map((filter) => <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="works-grid">
          {filteredWorks.map((work, index) => <button className={`work-card work-${index + 1}`} key={work.title} onClick={() => setSelectedWork(work)}><div className="work-image" style={{ background: work.accent }}><img src={work.image} alt={`${work.title} by ${work.artist}`} /></div><div className="work-meta"><span>{work.title}</span><span>{work.artist} · {work.year}</span></div></button>)}
        </div>
      </section>

      <section id="visit" className="visit-section">
        <div className="visit-color-block"><span className="visit-stamp">M / 24</span><div><p className="eyebrow">04 / Visit</p><h2>Come<br /><i>see for</i><br />yourself.</h2></div><span className="visit-arrow">↘</span></div>
        <div className="visit-info section-pad"><p className="eyebrow">The gallery</p><p className="visit-lead">A quiet room in the middle of the city, with a changing view.</p><div className="visit-details"><div><span>Address</span><p>Akarsu Caddesi 24<br />Cihangir, Istanbul</p></div><div><span>Hours</span><p>Tue—Sun, 11—19<br />Thursday late, until 21</p></div><div><span>Contact</span><p>hello@muse24.art<br />+90 212 555 24 24</p></div></div><button className="outline-button" onClick={() => window.open('https://maps.google.com/?q=Cihangir+Istanbul', '_blank')}>Get directions <span>↗</span></button></div>
      </section>

      <footer className="footer section-pad"><div><button className="wordmark" onClick={() => scrollTo("opening")}>MUSE <span>/</span> 24</button><p>Art, in the present tense.</p></div><div className="footer-links"><Link href="/exhibitions">Exhibitions</Link><Link href="/artists">Artists</Link><Link href="/archive">Archive</Link><Link href="/visit">Visit</Link></div><div className="footer-right"><span>© 2026 MUSE / 24</span><span>Made for looking</span></div></footer>

      {selectedWork && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedWork(null)}><div className="work-modal" role="dialog" aria-modal="true" aria-label={selectedWork.title} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedWork(null)} aria-label="Close artwork details">×</button><div className="modal-image" style={{ background: selectedWork.accent }}><img src={selectedWork.image} alt={selectedWork.title} /></div><div className="modal-content"><p className="eyebrow">Archive / {selectedWork.category}</p><h3>{selectedWork.title}</h3><p className="modal-artist">{selectedWork.artist}</p><div className="modal-specs"><span>{selectedWork.year}</span><span>{selectedWork.medium}</span><span>Available on request</span></div><button className="text-link">Enquire about this work <span>↗</span></button></div></div></div>}
    </main>
  );
}
