import { Weather, MotionSwitch, ThemeSwitch } from "@/components/SiteWeather";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactCard } from "@/components/ContactCard";
import { MetroScene } from "@/components/MetroScene";
import { NAME } from "@/lib/content";
import "./globals.css";
import "./folio.css";

const FALLBACK_SITE_URL = "https://portfolio-karan-r.vercel.app";

/**
 * Set NEXT_PUBLIC_SITE_URL in the Vercel project so share cards resolve to
 * absolute URLs. Parsed defensively: a stray BOM or newline from however the
 * variable was entered should not be able to fail the whole build.
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.replace(/^﻿/, "").trim();
  if (!raw) return FALLBACK_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

const siteUrl = resolveSiteUrl();

const title = "R. Karan · Software and data engineering";
const description =
  "I'm Karan, an MCA student at CHRIST, Bengaluru. I build data pipelines and backend systems, then try to break them. Here are the projects, each with what I did and what I measured.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "R. Karan",
  authors: [{ name: "R. Karan", url: "https://github.com/rkaran112" }],
  keywords: [
    "R. Karan",
    "data engineering",
    "software engineer",
    "data pipelines",
    "distributed systems",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "R. Karan",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

// Apply the visitor's theme before the page paints.
const initialAppearance = `
  (() => {
    const hour = new Date().getHours();
    let night = hour < 6 || hour >= 18;
    let paused = false;
    try {
      const saved = localStorage.getItem("folio-night");
      if (saved === "true" || saved === "false") night = saved === "true";
      paused = localStorage.getItem("folio-paused") === "true";
    } catch { /* Use the local clock when storage is unavailable. */ }
    document.documentElement.dataset.night = String(night);
    document.documentElement.dataset.paused = String(paused);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", night ? "#101b2d" : "#fbfcfd");
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#fbfcfd" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: initialAppearance }} />
      </head>
      <body className="paper" id="top">
        <Weather />
        <a className="skip" href="#content">Skip to content</a>
        <header className="mast">
          <Link href="/" className="signature">{NAME}</Link>
          <nav aria-label="Primary">
            <Link href="/demos">Demos</Link>
            <Link href="/archive">Archive</Link>
            <button id="contact" popoverTarget="karan-contact">Contact</button>
            <span className="scene-controls"><ThemeSwitch /><MotionSwitch /></span>
          </nav>
        </header>
        <ContactCard />
        <main id="content">{children}</main>
        <footer className="scene-footer"><MetroScene /></footer>
      </body>
    </html>
  );
}
