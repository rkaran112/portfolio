"use client";

import { useState } from "react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/content";

export function ContactCard() {
  const [feedback, setFeedback] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the address above to copy it.");
    }
  }
  return <div className="contact-wrap">
    <h1>Hello, I’m <button className="name-button" popoverTarget="karan-contact" aria-label="Karan, open contact card"><em>Karan.</em></button></h1>
    <div popover="auto" id="karan-contact" className="contact-card" onToggle={e => { if (e.newState === "open") setFeedback(""); }}>
      <header><strong>R. Karan</strong><button popoverTarget="karan-contact" popoverTargetAction="hide" aria-label="Close contact card">×</button></header>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <nav aria-label="Contact card"><button onClick={copyEmail}>Copy email</button><a href={GITHUB_URL}>GitHub</a><a href={LINKEDIN_URL}>LinkedIn</a></nav>
      <span role="status">{feedback}</span>
    </div>
  </div>;
}
