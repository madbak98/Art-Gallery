import Link from "next/link";
import { GalleryRoute } from "../components/gallery-route";

export const metadata = { title: "Artists — MUSE / 24", description: "Artists represented and exhibited by MUSE / 24." };

const artists = [
  { slug: "nadia-al-sayegh", name: "Nadia Al-Sayegh", practice: "Painting · Beirut / Istanbul", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1000&q=85" },
  { slug: "luka-mirov", name: "Luka Mirov", practice: "Sculpture · Belgrade", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85" },
  { slug: "maya-okafor", name: "Maya Okafor", practice: "Photography · Lagos / London", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85" },
  { slug: "jules-han", name: "Jules Han", practice: "Textile · Seoul / Paris", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1000&q=85" },
];

export default function ArtistsPage() {
  return (
    <GalleryRoute eyebrow="02 / Artists" title={<>People<br /><i>who make</i><br />space.</>} intro="Artists who make the familiar feel unfinished. Enter a practice, follow a thread, stay for the work." theme="red">
      <section className="artist-directory section-pad">
        {artists.map((artist, index) => <Link className="artist-row" href={`/artists/${artist.slug}`} key={artist.slug}><span className="artist-number">0{index + 1}</span><div className="artist-directory-image"><img src={artist.image} alt={artist.name} /></div><div><h2>{artist.name}</h2><p>{artist.practice}</p></div><span className="artist-arrow">↗</span></Link>)}
      </section>
    </GalleryRoute>
  );
}
