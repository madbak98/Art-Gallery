import Link from "next/link";

const routes = [
  { label: "Exhibitions", href: "/exhibitions" },
  { label: "Artists", href: "/artists" },
  { label: "Archive", href: "/archive" },
  { label: "Visit", href: "/visit" },
];

type GalleryRouteProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  theme: "blue" | "red" | "yellow" | "paper";
  children: React.ReactNode;
};

export function GalleryRoute({ eyebrow, title, intro, theme, children }: GalleryRouteProps) {
  return (
    <main className={`site-shell route-page route-${theme}`}>
      <aside className="route-rail">
        <Link className="rail-mark" href="/">M<span>/</span>24</Link>
        <div className="rail-line" />
        <nav className="rail-nav" aria-label="Gallery pages">
          {routes.map((route, index) => <Link key={route.href} href={route.href}><span>0{index + 1}</span>{route.label}</Link>)}
        </nav>
        <div className="rail-bottom">IST / 2026</div>
      </aside>

      <header className="route-topbar">
        <Link className="wordmark" href="/">MUSE <span>/</span> 24</Link>
        <span className="topbar-status"><i /> Open today · 11—19</span>
        <Link className="route-back" href="/">← Back to home</Link>
      </header>

      <section className="route-hero section-pad">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="route-intro">{intro}</p>
      </section>

      {children}

      <footer className="route-footer section-pad">
        <Link className="wordmark" href="/">MUSE <span>/</span> 24</Link>
        <p>Art, in the present tense.</p>
        <div>{routes.map((route) => <Link key={route.href} href={route.href}>{route.label}</Link>)}</div>
      </footer>
    </main>
  );
}
