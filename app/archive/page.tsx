import Link from "next/link";
import { GalleryRoute } from "../components/gallery-route";

export const metadata = { title: "Archive — MUSE / 24", description: "Selected works from the MUSE / 24 archive." };

const works = [
  { slug: "a-room-for-blue", title: "A Room for Blue", artist: "Nadia Al-Sayegh", year: "2026", medium: "Oil on linen", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85", color: "#ef513e" },
  { slug: "still-moving", title: "Still / Moving", artist: "Luka Mirov", year: "2025", medium: "Pigment, steel, light", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85", color: "#5464ff" },
  { slug: "after-image-04", title: "After Image 04", artist: "Maya Okafor", year: "2026", medium: "Archival pigment print", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85", color: "#ffcf3d" },
  { slug: "soft-collision", title: "Soft Collision", artist: "Jules Han", year: "2024", medium: "Textile, thread, wood", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=85", color: "#b9d9d4" },
];

export default function ArchivePage() {
  return <GalleryRoute eyebrow="03 / Archive" title={<>A closer<br /><i>look.</i></>} intro="A small record of the works we keep thinking about. Select a piece to see its details, artist, and medium." theme="paper"><section className="archive-route-grid section-pad">{works.map((work) => <Link className="archive-route-card" href={`/archive/${work.slug}`} key={work.slug}><div className="archive-route-image" style={{ background: work.color }}><img src={work.image} alt={work.title} /></div><div className="work-meta"><span>{work.title}</span><span>{work.artist} · {work.year}</span></div><p>{work.medium}</p></Link>)}</section></GalleryRoute>;
}
