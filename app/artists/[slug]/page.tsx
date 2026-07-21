import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryRoute } from "../../components/gallery-route";

const artists = {
  "nadia-al-sayegh": { name: "Nadia Al-Sayegh", practice: "Painting · Beirut / Istanbul", quote: "I want a painting to behave like a room you have just entered — familiar in its proportions, but impossible to map.", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1600&q=85" },
  "luka-mirov": { name: "Luka Mirov", practice: "Sculpture · Belgrade", quote: "The object becomes interesting when it starts to remember the body around it.", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1600&q=85" },
  "maya-okafor": { name: "Maya Okafor", practice: "Photography · Lagos / London", quote: "Every image is a room with the door still open.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1600&q=85" },
  "jules-han": { name: "Jules Han", practice: "Textile · Seoul / Paris", quote: "Softness is not the opposite of structure. It is how structure stays alive.", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1600&q=85" },
} as const;

export function generateStaticParams() { return Object.keys(artists).map((slug) => ({ slug })); }

export default async function ArtistDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = artists[slug as keyof typeof artists];
  if (!artist) notFound();

  return <GalleryRoute eyebrow={`02 / Artist · ${artist.practice}`} title={<>{artist.name}</>} intro={artist.quote} theme="paper"><section className="detail-hero section-pad"><div className="detail-image artist-detail-image"><img src={artist.image} alt={artist.name} /></div><div className="detail-facts"><p className="eyebrow">Current exhibition</p><p>Things in the corner.<br />On view through 18.06.26</p><Link className="text-link" href="/archive">View works in archive <span>↗</span></Link></div></section></GalleryRoute>;
}
