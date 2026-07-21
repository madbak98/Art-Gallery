import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryRoute } from "../../components/gallery-route";

const works = {
  "a-room-for-blue": { title: "A Room for Blue", artist: "Nadia Al-Sayegh", year: "2026", medium: "Oil on linen", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1600&q=85", color: "#ef513e" },
  "still-moving": { title: "Still / Moving", artist: "Luka Mirov", year: "2025", medium: "Pigment, steel, light", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1600&q=85", color: "#5464ff" },
  "after-image-04": { title: "After Image 04", artist: "Maya Okafor", year: "2026", medium: "Archival pigment print", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1600&q=85", color: "#ffcf3d" },
  "soft-collision": { title: "Soft Collision", artist: "Jules Han", year: "2024", medium: "Textile, thread, wood", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1600&q=85", color: "#b9d9d4" },
} as const;

export function generateStaticParams() { return Object.keys(works).map((slug) => ({ slug })); }

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works[slug as keyof typeof works];
  if (!work) notFound();

  return <GalleryRoute eyebrow={`03 / Archive · ${work.year}`} title={<>{work.title}</>} intro={`${work.artist} · ${work.medium}`} theme="paper"><section className="detail-hero section-pad"><div className="detail-image" style={{ background: work.color }}><img src={work.image} alt={work.title} /></div><div className="detail-facts"><p className="eyebrow">Work details</p><p>{work.artist}<br />{work.year}<br />{work.medium}</p><a className="text-link" href="mailto:hello@muse24.art">Enquire about this work <span>↗</span></a><Link className="text-link" href="/archive">Back to archive <span>↩</span></Link></div></section></GalleryRoute>;
}
