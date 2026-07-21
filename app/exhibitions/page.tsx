import Link from "next/link";
import { GalleryRoute } from "../components/gallery-route";

export const metadata = {
  title: "Exhibitions — MUSE / 24",
  description: "Current and upcoming exhibitions at MUSE / 24.",
};

const exhibitions = [
  { status: "On view · through 18.06.26", title: "Things in the corner.", copy: "Six artists pull the overlooked into focus, making room for surprise, friction, and a little bit of light.", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1400&q=85", color: "#5464ff" },
  { status: "Upcoming · 02.07—21.08.26", title: "The soft machine.", copy: "A group exhibition about bodies, tools, and the objects that learn to move with us.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85", color: "#ef513e" },
];

export default function ExhibitionsPage() {
  return (
    <GalleryRoute eyebrow="01 / Exhibitions" title={<>What is<br /><i>happening</i><br />now.</>} intro="The gallery changes with every season. Find the show on view, what is coming next, and the conversations around it." theme="blue">
      <section className="route-list section-pad">
        {exhibitions.map((exhibition, index) => (
          <article className="exhibition-row" key={exhibition.title}>
            <div className="exhibition-index">0{index + 1}</div>
            <div className="exhibition-copy"><p className="eyebrow">{exhibition.status}</p><h2>{exhibition.title}</h2><p>{exhibition.copy}</p><Link className="text-link" href={`/exhibitions/${index === 0 ? "things-in-the-corner" : "the-soft-machine"}`}>View exhibition <span>↗</span></Link></div>
            <div className="exhibition-image" style={{ background: exhibition.color }}><img src={exhibition.image} alt={exhibition.title} /></div>
          </article>
        ))}
      </section>
    </GalleryRoute>
  );
}
