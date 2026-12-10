/** Shared drawing used in the skyline and the lighter breezes around the page. */
export function WindLeaves() {
  return <g>
    <g fill="none" stroke="#88a8a4" strokeWidth="1.35" strokeLinecap="round">
      <path d="M2 31c26 5 37-17 61-12s26 19 47 10c12-6 12-18 3-18-9 0-8 17 8 18 16 1 26-12 43-10"/>
      <path d="M18 40c17 0 24-11 39-10m70 8c16 1 28-13 43-10" opacity=".65"/>
    </g>
    {[[52,17,"#829958"],[100,37,"#be8547"],[152,13,"#699471"]].map(([x,y,color],i) =>
      <g key={x} transform={`translate(${x} ${y}) rotate(${i*38-22})`}>
        <g className="flying-leaf" style={{animationDelay:(-.45*i)+"s"}}>
          <path d="M-7 1Q-4-7 7-3Q5 4-4 4Z" fill={String(color)}/>
          <path d="M-8 3L4-2" fill="none" stroke="#5e6742" strokeWidth=".8"/>
        </g>
      </g>)}
  </g>;
}
