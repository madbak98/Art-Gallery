import Link from "next/link";

const works = [
  {
    slug: "a-room-for-blue",
    title: "A Room for Blue",
    artist: "Nadia Al-Sayegh",
    year: "2026",
    type: "Painting",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=88",
    color: "#e7c3bb",
  },
  {
    slug: "still-moving",
    title: "Still / Moving",
    artist: "Luka Mirov",
    year: "2025",
    type: "Sculpture",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=88",
    color: "#bdc9d6",
  },
  {
    slug: "after-image-04",
    title: "After Image 04",
    artist: "Maya Okafor",
    year: "2026",
    type: "Photography",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=88",
    color: "#d5cb93",
  },
  {
    slug: "soft-collision",
    title: "Soft Collision",
    artist: "Jules Han",
    year: "2024",
    type: "Textile",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=88",
    color: "#c3d8d3",
  },
];

export default function Home() {
  return (
    <main className="alche-shell">
      <header className="studio-nav">
        <Link className="studio-logo" href="#top">MUSE <span>/</span> 24</Link>
        <p className="studio-context">Contemporary art gallery<br />Istanbul / since 2026</p>
        <nav className="studio-links" aria-label="Main navigation">
          <a href="#works">Works</a>
          <a href="#about">About</a>
          <Link href="/visit">Visit</Link>
        </nav>
        <Link className="studio-contact" href="mailto:hello@muse24.art">Contact <span>↗</span></Link>
      </header>

      <section className="alche-hero" id="top">
        <div className="hero-topline"><span>00 / MUSE — 24</span><span>Scroll to explore →</span></div>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-statement"><p className="studio-kicker">A gallery for the living image</p><h1>Make<br /><em>room</em><br />for looking.</h1></div>
        <div className="hero-art-stage"><div className="hero-art-frame"><img src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1500&q=88" alt="A large-scale contemporary art installation" /></div><span className="hero-art-label">Current exhibition<br /><b>Things in the corner.</b></span></div>
        <div className="hero-bottomline"><span>01—04 / Selected works</span><span>24° 56′ N, 54° 22′ E</span><span>↓</span></div>
      </section>

      <section className="works-section" id="works">
        <div className="section-intro"><div className="section-number">01 / Works</div><h2>Selected<br /><em>works</em></h2><p>We work with artists who make the familiar feel unfinished. Explore a living archive of paintings, objects, photographs, and gestures.</p></div>
        <div className="work-list">
          {works.map((work, index) => (
            <Link className="hover-work-row" href={`/archive/${work.slug}`} key={work.slug}>
              <span className="work-index">0{index + 1}</span>
              <span className="work-title"><b>{work.title}</b><small>{work.artist}</small></span>
              <span className="work-type">{work.type}</span>
              <span className="work-year">{work.year}</span>
              <span className="work-arrow">↗</span>
              <span className="work-preview" style={{ background: work.color }}><img src={work.image} alt="" /></span>
            </Link>
          ))}
        </div>
        <div className="works-outro"><Link className="circle-cta" href="/archive">All works <span>↗</span></Link><span>Scroll / hover / enter</span></div>
      </section>

      <section className="image-statement">
        <img src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=2000&q=88" alt="Sculptural work in a quiet gallery" />
        <div className="image-statement-overlay"><p className="studio-kicker">The room is part of the work</p><h2>Slow<br /><em>down.</em></h2><Link href="/exhibitions/things-in-the-corner">Enter exhibition <span>↗</span></Link></div>
        <div className="image-statement-meta"><span>02 / Current view</span><span>Installation detail, 2026</span></div>
      </section>

      <section className="about-section" id="about">
        <div className="section-number">02 / About</div>
        <div className="about-copy"><p className="studio-kicker">A quiet room in the middle of the city</p><h2>Art, in the<br /><em>present tense.</em></h2><p className="about-body">MUSE / 24 is a contemporary art gallery in Istanbul. We make space for artists who shift perspective, challenge the obvious, and invite a second look.</p><Link className="text-link-dark" href="/artists">Meet the artists <span>↗</span></Link></div>
        <div className="about-side"><span>03</span><p>Exhibitions<br />Artists<br />Conversations<br />Archive</p></div>
      </section>

      <section className="visit-strip" id="visit">
        <div><div className="section-number">03 / Visit</div><h2>Come<br /><em>see for</em><br />yourself.</h2></div>
        <div className="visit-strip-info"><p>A changing view at<br />Akarsu Caddesi 24<br />Cihangir, Istanbul</p><Link className="text-link-dark" href="/visit">Plan your visit <span>↗</span></Link></div>
        <span className="visit-strip-mark">M / 24</span>
      </section>

      <footer className="studio-footer"><Link className="studio-logo" href="#top">MUSE <span>/</span> 24</Link><p>Art, in the present tense.</p><div><Link href="/exhibitions">Exhibitions</Link><Link href="/artists">Artists</Link><Link href="/archive">Archive</Link><Link href="/visit">Visit</Link></div><span>© 2026 / Made for looking</span></footer>
    </main>
  );
}
