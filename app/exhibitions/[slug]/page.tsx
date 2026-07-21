import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryRoute } from "../../components/gallery-route";

const exhibitions = {
  "things-in-the-corner": { status: "On view · through 18.06.26", title: "Things in the corner.", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1800&q=85", color: "#5464ff", copy: "What happens when an object refuses to sit quietly in the background? Six artists pull the overlooked into focus, making room for surprise, friction, and a little bit of light.", artists: "Nadia Al-Sayegh · Luka Mirov · Maya Okafor · Jules Han" },
  "the-soft-machine": { status: "Upcoming · 02.07—21.08.26", title: "The soft machine.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1800&q=85", color: "#ef513e", copy: "A group exhibition about bodies, tools, and the objects that learn to move with us.", artists: "Mina Park · Sol Adebayo · Theo March" },
} as const;

export function generateStaticParams() { return Object.keys(exhibitions).map((slug) => ({ slug })); }

export default async function ExhibitionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exhibition = exhibitions[slug as keyof typeof exhibitions];
  if (!exhibition) notFound();

  return (
    <GalleryRoute eyebrow={`01 / Exhibition · ${exhibition.status}`} title={<>{exhibition.title}</>} intro={exhibition.copy} theme="paper">
      <section className="detail-hero section-pad"><div className="detail-image" style={{ background: exhibition.color }}><img src={exhibition.image} alt={exhibition.title} /></div><div className="detail-facts"><p className="eyebrow">Artists in the room</p><p>{exhibition.artists}</p><Link className="text-link" href="/visit">Plan your visit <span>↗</span></Link></div></section>
    </GalleryRoute>
  );
}
