"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Preference = "night" | "paused";

function subscribe(notify: () => void) {
  window.addEventListener("portfolio-weather", notify);
  return () => window.removeEventListener("portfolio-weather", notify);
}

export function usePreference(key: Preference) {
  const enabled = useSyncExternalStore(subscribe, () => document.documentElement.dataset[key] === "true", () => false);
  function toggle() {
    const value = String(document.documentElement.dataset[key] !== "true");
    document.documentElement.dataset[key] = value;
    if (key === "night") document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "true" ? "#101b2d" : "#fbfcfd");
    try { localStorage.setItem("folio-" + key, value); } catch { /* Storage is optional. */ }
    window.dispatchEvent(new Event("portfolio-weather"));
  }
  return [enabled, toggle] as const;
}

export function ThemeSwitch() {
  const [night, toggle] = usePreference("night");
  return <button className="theme-toggle" type="button" aria-label="Night theme" aria-pressed={night} title={night ? "Use daylight" : "Use moonlight"} onClick={toggle}>
    {night ? <Moon size={18}/> : <Sun size={18}/>}
  </button>;
}

export function MotionSwitch() {
  const [paused, toggle] = usePreference("paused");
  return <button className="motion-switch" type="button" aria-pressed={paused} onClick={toggle}>{paused ? "Play scenery" : "Pause scenery"}</button>;
}

export function Weather() {
  return <div className="weather" aria-hidden="true">
    {[0,1,2].map(i => <svg className={'gust gust-' + i} key={i} viewBox="0 0 160 40" fill="none" stroke="currentColor" strokeLinecap="round"><path d="M3 24c38 0 51-19 78-12s41 13 72 3M25 31c21-1 38-9 53-9"/></svg>)}
    {[0,1,2].map(i => <i className={'meteor meteor-' + i} key={i}/>)}
  </div>;
}
