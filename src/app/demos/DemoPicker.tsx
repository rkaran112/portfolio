"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectDemo } from "@/components/sections/ProjectDemo";
import { dataChoices } from "@/components/data-demos/catalog";
import { DataDemo } from "@/components/data-demos/DataDemo";
import { GITHUB_URL, flagship } from "@/lib/content";

const choices = [
  { slug: "relay", name: "Relay", brief: "One worker crashes during a job. Watch a second worker finish it, then see what happens when the first worker tries to save an old result." },
  { slug: "lattice", name: "Lattice", brief: "Scroll through a million spreadsheet rows. Watch the row numbers change while the browser reuses the same small set of rows on screen." },
  { slug: "cacheopt", name: "CacheOpt", brief: "A database can save a result for the next person who asks the same question. Compare how long the slower requests took before and after this change in my benchmark." },
  { slug: "quorum", name: "Quorum", brief: "Three computers share a record. In this small voting example, take computers offline to see how many must still agree before a change can be saved." },
  { slug: "resume-tailor", name: "Resume Tailor", brief: "Pick a sample job. This example compares its keywords with three project descriptions and shows the closest match for your résumé." },
];

function VoteDemo() {
  const [online, setOnline] = useState([true, true, true]);
  const count = online.filter(Boolean).length;
  return <>
    <p>Which computers are online?</p>
    <div className="demo-options">{online.map((state,i) => <button key={i} aria-pressed={state} onClick={() => setOnline(online.map((v,n) => i === n ? !v : v))}>Computer {i+1} · {state ? "online" : "offline"}</button>)}</div>
    <p role="status">{count} of 3 available. {count >= 2 ? "A majority can agree and save the change." : "Too few computers can agree. The change must wait."}</p>
  </>;
}

const jobs = [
  { name: "Data analyst", words: ["sql","reporting"] },
  { name: "Backend engineer", words: ["python","queue"] },
  { name: "Frontend engineer", words: ["react","spreadsheet"] },
];
const bullets = [
  "Used SQL to trace delays in purchase orders and improve reporting.",
  "Built a Python task queue that safely retries failed jobs.",
  "Built a React spreadsheet that handles a million rows.",
];

function ResumeDemo() {
  const [index,setIndex] = useState(0);
  const job = jobs[index];
  const score = (text: string) => job.words.filter(word => text.toLowerCase().includes(word)).length;
  const best = [...bullets].sort((a,b) => score(b)-score(a))[0];
  return <>
    <p>Choose a sample job</p>
    <div className="demo-options">{jobs.map((j,i) => <button key={j.name} aria-pressed={i === index} onClick={() => setIndex(i)}>{j.name}</button>)}</div>
    <div role="status"><small>Matched words · {job.words.join(", ")}</small><p>{best}</p></div>
  </>;
}

export function DemoPicker() {
  const [slug, setSlug] = useState("customer360");
  const dataChoice = dataChoices.find(item => item.slug === slug);
  const current = dataChoice ?? choices.find(item => item.slug === slug)!;
  const project = flagship.find(item => item.slug === slug);
  return <>
    <label htmlFor="demo-choice">Choose a project</label>
    <select id="demo-choice" value={slug} onChange={event => setSlug(event.target.value)}>
      <optgroup label="Data engineering">{dataChoices.map(item => <option value={item.slug} key={item.slug}>{item.name}</option>)}</optgroup>
      <optgroup label="Software systems">{choices.map(item => <option value={item.slug} key={item.slug}>{item.name}</option>)}</optgroup>
    </select>
    <h2>{current.name}</h2>
    <p className="demo-brief" aria-live="polite">{current.brief}</p>
    <div key={slug} className="demo-stage">{dataChoice ? <DataDemo slug={slug}/> : slug === "quorum" ? <VoteDemo/> : slug === "resume-tailor" ? <ResumeDemo/> : <ProjectDemo slug={slug} accent={project?.accent ?? "#b5d6ff"}/>}</div>
    {project ? <Link href={`/projects/${slug}`}>Read the project notes</Link> : <a href={`${GITHUB_URL}/${slug}`}>Read the project on GitHub</a>}
  </>;
}
