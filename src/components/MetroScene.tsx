"use client";

import { WindLeaves } from "./WindLeaves";
import { usePreference } from "./SiteWeather";

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#516f77" strokeWidth="1.6">
    <path className="canopy" fill="#d8e7ce" d="M-24 -14Q-36 -27 -20 -37Q-22 -53 -7 -54Q2 -71 15 -54Q32 -55 32 -37Q45 -18 25 -12Q0 -5 -24 -14Z"/>
    <path d="M2 0v-40m0 18-12-12m12 5 13-13" fill="none"/>
  </g>;
}

function Coach({ x }: { x: number }) {
  return <g transform={`translate(${x},0)`}>
    <rect x="0" y="0" width="75" height="20" rx="5" fill="#fff8ee" stroke="#3f506a" strokeWidth="1.7"/>
    <path d="M2 15h71" stroke="#8664a9" strokeWidth="4"/>
    {[7,21,35,49,62].map(n => <rect key={n} x={n} y="4" width="8" height="6" rx="1" fill="#587185"/>)}
    <path d="M10 20h8m38 0h8" stroke="#39455c" strokeWidth="4"/>
  </g>;
}

export function MetroScene() {
  const [night, toggleNight] = usePreference("night");
  return <figure className="metro-scene">
    <button className="sky-switch" type="button" onClick={toggleNight} aria-pressed={night} aria-label="Night theme, switch the sky and portfolio colors">
    <svg viewBox="0 0 1200 208" preserveAspectRatio="xMidYMax slice" role="img" aria-label="An illustrated metro train travels above the trees and rooftops of Bengaluru.">
      <defs><pattern id="windows" width="14" height="13" patternUnits="userSpaceOnUse"><rect x="4" y="4" className="window-light" width="5" height="5" fill="#c3d2dc"/></pattern></defs>
      <g className="stars" fill="#fff1c9">{Array.from({length:58},(_,i) => <circle key={i} cx={(i*173+22)%1200} cy={(i*41+9)%93} r={i%5 === 0 ? 1.9 : 1.1} style={{animationDelay: -(i%7)+"s"}}/>)}</g>
      <g className="scene-wind">{[[65,82],[345,67],[645,93],[920,48]].map(([x,y],i) =>
        <g key={x} transform={`translate(${x} ${y}) scale(.78)`}><g className="leaf-stream" style={{animationDelay:(-2*i)+"s"}}><WindLeaves /></g></g>
      )}</g>
      <circle className="sun" cx="862" cy="61" r="30" fill="#f8cf9b"/>
      <path className="moon" fill="#fff1c9" d="M880 32a29 29 0 1 0 7 49 30 30 0 0 1-7-49z"/>
      <g className="clouds" fill="none" stroke="#c0cdd4" strokeWidth="1.5" strokeLinecap="round"><path d="M137 48h76q-2-8-13-8-9-18-23-6-14-3-17 9h-23m461-20h53q-4-10-15-8-12-14-21 0h-13m329 44h64q-4-11-17-9-11-15-23-2h-13"/></g>
      <path className="hills" fill="#e6eef1" d="M0 129Q120 87 229 113T451 106Q559 76 711 109T974 103Q1070 80 1200 107v101H0Z"/>
      {[[-8,74,65],[61,47,42],[145,90,76],[195,65,51],[315,48,37],[388,72,62],[474,46,48],[726,62,60],[776,75,43],[930,68,75],[1034,89,67],[1144,67,59]].map(([x,h,w]) =>
        <g key={x} transform={`translate(${x},${173-h})`}><rect width={w} height={h} className="building" fill="#eef2f2" stroke="#9baeb9"/><rect x="4" y="4" width={w-8} height={h-5} fill="url(#windows)"/><path d={`M0 0h${w}`} stroke="#8195a4" strokeWidth="3"/></g>)}
      <g fill="#fae9cf" stroke="#8c847a" strokeWidth="1.5">
        <path d="M550 166v-44h128v44m-115-45v-13h101v13m-76-14v-9h49v9"/>
        <path d="M592 99q0-17 20-23 20 6 20 23zm20-23v-8m-58 54q0-13 10-16 10 3 10 16zm100 0q0-13 10-16 10 3 10 16z"/>
        {[561,577,593,609,625,641,657].map(x=><path key={x} d={`M${x} 152v-15q4-8 8 0v15`} fill="#bdc5c5"/>)}
      </g>
      <path d="M0 187h1200v21H0z" fill="#dae4d6"/>
      {[35,115,281,365,505,702,843,1009,1113,1180].map((x,i)=><Tree key={x} x={x} y={187} scale={.66+(i%3)*.12}/>)}
      <g fill="#d4dce2" stroke="#738396" strokeWidth="1.5">{[42,191,340,489,638,787,936,1085].map(x=><path key={x} d={`M${x} 140h31l-9 11v43h-12v-43z`}/>)}</g>
      <path d="M0 134h1200v8H0z" fill="#c5cfda" stroke="#778697" strokeWidth="1.5"/>
      <g transform="translate(0,112)"><g className="train"><Coach x={0}/><Coach x={78}/><Coach x={156}/></g></g>
      <path d="M0 196q170-10 303-2t280 0 303 1 314-2v15H0Z" fill="#c0d1ba"/>
    </svg>
    <span className="sky-hint">{night ? "Switch to daylight" : "Switch to moonlight"}</span>
    </button>
  </figure>;
}
