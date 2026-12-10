import Link from "next/link";
import { education, experience, flagship, supporting, GITHUB_URL } from "@/lib/content";

const selected = [
  { slug: "customer360", title: "Customer 360", field: "Data engineering", detail: "I joined CRM records, orders and support tickets into 497 customer profiles. Every rejected row carries a reason." },
  { slug: "relay", title: "Relay", field: "Distributed systems", detail: "A PostgreSQL task queue that lets a worker retry a job without applying the same change twice." },
  { slug: "lattice", title: "Lattice", field: "Browser engineering", detail: "A million-row spreadsheet that reuses about 560 cells on screen and runs its formulas in a background worker." },
];

export const metadata = { title: "Archive · R. Karan", alternates: { canonical: "/archive" } };

export default function Archive() {
  const other = flagship.filter(p => !selected.some(s => s.slug === p.slug));
  return (
    <div className="sheet subpage">
      <h1>Archive</h1>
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
    </div>
  );
}
