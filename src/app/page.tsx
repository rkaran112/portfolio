import Link from "next/link";
import { LegacyHomeLinks } from "@/components/LegacyHomeLinks";

export default function Home() {
  return (
    <div className="landing">
      <LegacyHomeLinks />
      <section className="intro" id="about">
        <div className="byline">Bengaluru, India <span aria-hidden="true">/</span> Software &amp; data</div>
        <h1>Hello, I’m <button className="name-button" popoverTarget="karan-contact" aria-label="Karan, open contact card"><em>Karan.</em></button></h1>
        <p>I’m studying computer applications at CHRIST in Bengaluru. I build data pipelines and backend systems, and I like finding out what happens when they break.</p>
        <p>What happens if a worker crashes halfway through a job? How do you scroll through a million rows on a laptop? <Link href="/demos">Try the demos</Link> and see for yourself.</p>
        <Link className="archive-link" href="/archive">Projects &amp; background</Link>
      </section>
    </div>
  );
}
