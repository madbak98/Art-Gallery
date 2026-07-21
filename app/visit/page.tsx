import Link from "next/link";
import { GalleryRoute } from "../components/gallery-route";

export const metadata = { title: "Visit — MUSE / 24", description: "Plan a visit to MUSE / 24 in Istanbul." };

export default function VisitPage() {
  return <GalleryRoute eyebrow="04 / Visit" title={<>Come<br /><i>see for</i><br />yourself.</>} intro="A quiet room in the middle of the city, with a changing view. We look forward to welcoming you." theme="yellow"><section className="visit-route section-pad"><div className="visit-route-intro"><p className="eyebrow">The gallery</p><p>A place to slow down, look closely, and leave with a different sense of scale.</p><Link className="outline-button" href="https://maps.google.com/?q=Cihangir+Istanbul">Get directions <span>↗</span></Link></div><div className="visit-route-details"><div><span>Address</span><p>Akarsu Caddesi 24<br />Cihangir, Istanbul</p></div><div><span>Hours</span><p>Tue—Sun, 11—19<br />Thursday late, until 21</p></div><div><span>Contact</span><p>hello@muse24.art<br />+90 212 555 24 24</p></div></div></section></GalleryRoute>;
}
