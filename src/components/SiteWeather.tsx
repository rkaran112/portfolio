"use client";

import { useSyncExternalStore } from "react";
import { Moon, Pause, Play, Sun } from "lucide-react";

import { WindLeaves } from "./WindLeaves";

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
  return <button className="motion-switch" type="button" aria-label={paused ? "Play scenery" : "Pause scenery"} title={paused ? "Play scenery" : "Pause scenery"} onClick={toggle}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>;
}

export function Weather() {
  return <div className="weather" aria-hidden="true">
    {[[2,16],[76,26],[9,49],[83,74],[20,85],[66,7]].map(([left,top],i) =>
      <svg className="gust" key={left} style={{left:left+"%",top:top+"%",animationDelay:(-i*1.6)+"s"}} viewBox="0 0 180 58">
        <WindLeaves />
      </svg>)}
    <div className="star-field">{Array.from({length:72},(_,i) =>
      <i key={i} className={i%11 === 0 ? "bright-star" : ""} style={{
        left: ((i*61.8034+3)%100)+"%", top: ((i*41.4214+7)%100)+"%",
        animationDelay: -(i%9)+"s", width: i%4 === 0 ? 3 : 2,
      }}/>)}</div>
    {[0,1,2].map(i => <i className={'meteor meteor-' + i} key={i}/>)}
  </div>;
}
