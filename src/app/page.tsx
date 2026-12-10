import Link from "next/link";
import { education, experience, flagship, supporting, GITHUB_URL, LINKEDIN_URL, EMAIL } from "@/lib/content";

const selected = [
  { slug: "customer360", title: "Customer 360", field: "Data engineering", detail: "I joined CRM records, orders and support tickets into 497 customer profiles. Every rejected row carries a reason." },
  { slug: "relay", title: "Relay", field: "Distributed systems", detail: "A PostgreSQL task queue that lets a worker retry a job without applying the same change twice." },
  { slug: "lattice", title: "Lattice", field: "Browser engineering", detail: "A million-row spreadsheet that reuses about 560 cells on screen and runs its formulas in a background worker." },
];

export default function Home() {
  const other = flagship.filter(p => !selected.some(s => s.slug === p.slug));
  return (
    <>
      <section className="intro" id="about">
        <div className="byline">Bengaluru, India <span aria-hidden="true">/</span> Software &amp; data</div>
        <h1>Hello, I’m <em>Karan.</em></h1>
        <p>I’m studying computer applications at CHRIST in Bengaluru. I build data pipelines and backend systems, and I like finding out what happens when they break.</p>
        <p>That usually starts with a question. Can I <Link href="/projects/customer360">account for every row</Link> in a messy dataset? Can a <Link href="/projects/relay">worker crash</Link> halfway through a job and still finish it exactly once?</p>
        <div className="intro-links"><a href={GITHUB_URL}>GitHub</a><a href={LINKEDIN_URL}>LinkedIn</a><a href={`mailto:${EMAIL}`}>Get in touch</a></div>
      </section>
      <div className="sheet">
        <figure className="pipeline-sketch">
          <svg viewBox="0 0 600 118" role="img" aria-labelledby="pipeline-title">
            <title id="pipeline-title">Customer 360 merges CRM, orders and tickets into 497 customer profiles</title>
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M112 27h66c45 0 40 32 85 32h95M112 59h151M112 91h66c45 0 40-32 85-32" />
              <rect x="358" y="38" width="176" height="42" rx="5" />
              <circle cx="112" cy="27" r="4" /><circle cx="112" cy="59" r="4" /><circle cx="112" cy="91" r="4" />
            </g>
            <g fill="currentColor" fontFamily="monospace" fontSize="17">
              <text x="91" y="32" textAnchor="end">CRM</text><text x="91" y="64" textAnchor="end">Orders</text><text x="91" y="96" textAnchor="end">Tickets</text>
              <text x="446" y="65" textAnchor="middle">497 profiles</text>
            </g>
          </svg>
          <figcaption><Link href="/projects/customer360">Inside Customer 360</Link></figcaption>
        </figure>
        <section id="projects">
          <div className="section-head"><h2>Selected work</h2><a href={GITHUB_URL}>GitHub profile</a></div>
          {selected.map((s) => (
            <article key={s.slug} className="work-row">
              <span className="field">{s.field}</span>
              <div><h3><Link href={`/projects/${s.slug}`}>{s.title}</Link></h3><p>{s.detail}</p></div>
            </article>
          ))}
          <details><summary>More projects</summary><ul className="archive">
            {other.map(p => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.name}</Link><p>{p.hook}</p></li>)}
            {supporting.map(p => <li key={p.name}>{p.repo.kind === "public" ? <a href={p.repo.url}>{p.name}</a> : <strong>{p.name}</strong>}<p>{p.note}</p></li>)}
          </ul></details>
        </section>
        <section id="background">
          <h2>Background</h2>
          {experience.map(e => <div className="work-row" key={e.org}><span className="field">{e.period}</span><div><h3>{e.org}</h3><p>{e.title}. {e.points[0]}</p></div></div>)}
          {education.map(e => <div className="work-row" key={e.campus}><span className="field">{e.period}</span><div><h3>{e.qualification}</h3><p>{e.institution}, {e.campus}</p></div></div>)}
        </section>
        <section id="demos"><h2>Interactive demos</h2><div className="intro-links">{flagship.filter(p => p.instrument).map(p => <Link href={`/projects/${p.slug}#demo`} key={p.slug}>{p.name}</Link>)}</div></section>
      </div>
    </>
  );
}
