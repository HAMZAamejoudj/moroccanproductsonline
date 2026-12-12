"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/site";
import { WORLD_MAP_VIEWBOX, WORLD_LAND_PATH, WORLD_BORDERS_PATH, PROJECTED_POINTS } from "@/data/world-geography";

export interface MapRegion { id: string; name: string; caption: string; point: keyof typeof PROJECTED_POINTS; status?: "verified" | "potential"; }
export interface SecondaryMarket { id: string; name: string; point: keyof typeof PROJECTED_POINTS; }
interface Props { origin: {name:string;caption:string}; regions:MapRegion[]; secondaryMarkets?:SecondaryMarket[]; illustrativeNote:string; locale:Locale; }
const ORIGIN = PROJECTED_POINTS.morocco;
function arc(x: number,y: number) {
  const [a,b]=ORIGIN; const distance=Math.hypot(x-a,y-b);
  return `M${a} ${b} Q${(a+x)/2} ${Math.min(b,y)-Math.min(72,distance*.18)} ${x} ${y}`;
}
const labels: Record<Locale,{legend:string;select:string;origin:string}>={
 en:{legend:"Illustrative destinations",select:"Explore a market",origin:"Marrakech, Morocco"},
 fr:{legend:"Destinations illustratives",select:"Explorer un marché",origin:"Marrakech, Maroc"},
 ar:{legend:"وجهات توضيحية",select:"استكشف سوقاً",origin:"مراكش، المغرب"},
};
export function GlobalReachMap({origin,regions,secondaryMarkets=[],illustrativeNote,locale}:Props){
 const [active,setActive]=useState("origin");
 const [revealed,setRevealed]=useState(false);
 const wrap=useRef<HTMLDivElement>(null);
 const id=useId().replace(/:/g,"");
 const copy=labels[locale];
 const markets=[...regions,...secondaryMarkets].filter(m=>PROJECTED_POINTS[m.point]);
 const selected=markets.find(m=>m.id===active);
 useEffect(()=>{const el=wrap.current;if(!el)return; if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setRevealed(true);return;} const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setRevealed(true);io.disconnect();}},{threshold:.12});io.observe(el);return()=>io.disconnect();},[]);
 const choose=(key:string)=>setActive(key);
 return <div ref={wrap} className={`reach-map ${revealed?"reach-map--revealed":""}`} dir={locale==="ar"?"rtl":"ltr"} onKeyDown={e=>{if(e.key==="Escape")choose("origin");}}>
  <div className="reach-map-legend"><span><i className="reach-origin-dot"/>{copy.origin}</span><span><i className="reach-market-dot"/>{copy.legend}</span></div>
  <svg viewBox={`0 0 ${WORLD_MAP_VIEWBOX.width} ${WORLD_MAP_VIEWBOX.height}`} className="reach-geography" aria-labelledby={`${id}-title`} style={{direction:"ltr"}}>
   <title id={`${id}-title`}>{copy.origin} · {copy.legend}</title>
   <defs><filter id={`${id}-outline`} x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#241a23" floodOpacity=".35"/></filter></defs>
   <path d={WORLD_LAND_PATH} fill="#f5eee6"/>
   <path d={WORLD_BORDERS_PATH} fill="none" stroke="#b8a594" strokeWidth=".7" opacity=".9" vectorEffect="non-scaling-stroke"/>
   {markets.filter(m=>regions.some(r=>r.id===m.id)||m.id===active||m.id==="brazil"||m.id==="australia"||m.id==="china").map((m,i)=>{const [x,y]=PROJECTED_POINTS[m.point];const d=arc(x,y);return <g key={m.id} className={`reach-route ${m.id===active?"reach-route--active":""}`} style={{"--route-delay":`${Math.min(i,7)*90}ms`} as React.CSSProperties}><path d={d} stroke="#30242f" strokeWidth={m.id===active?3.4:2.7} strokeDasharray="3 5" fill="none" vectorEffect="non-scaling-stroke" opacity=".82"/><path d={d} stroke={m.id===active?"#f4aeb8":"#e58e9b"} strokeWidth={m.id===active?2:1.35} strokeDasharray="3 5" fill="none" vectorEffect="non-scaling-stroke"/></g>})}
   {markets.map(m=>{const [x,y]=PROJECTED_POINTS[m.point];const major=regions.some(r=>r.id===m.id);return <g key={m.id} className="reach-marker" role="button" tabIndex={0} aria-label={m.name} aria-pressed={active===m.id} onMouseEnter={()=>choose(m.id)} onFocus={()=>choose(m.id)} onClick={()=>choose(m.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose(m.id);}}}><circle cx={x} cy={y} r="12" fill="transparent"/><circle cx={x} cy={y} r={active===m.id?7:major?5.5:3.7} fill="#a51c20" stroke="#f5eee6" strokeWidth="1.3"/><title>{m.name}</title></g>})}
   <g className="reach-marker" role="button" tabIndex={0} aria-label={copy.origin} aria-pressed={active==="origin"} onFocus={()=>choose("origin")} onMouseEnter={()=>choose("origin")} onClick={()=>choose("origin")} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose("origin");}}}>
    <circle className="reach-origin-ring" cx={ORIGIN[0]} cy={ORIGIN[1]} r="15" fill="none" stroke="#e58e9b" strokeWidth="1.8"/>
    <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="8.5" fill="#a51c20" stroke="#fff" strokeWidth="2.2"/>
    <path d={`M${ORIGIN[0]-5} ${ORIGIN[1]+7} l-25 29 h-28`} fill="none" stroke="#f4aeb8" strokeWidth="1.5"/>
    <text x={ORIGIN[0]-63} y={ORIGIN[1]+40} textAnchor="end" fontSize="15" fontWeight="700" fill="#f5eee6" stroke="#30242f" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round" filter={`url(#${id}-outline)`}>{copy.origin}</text>
   </g>
  </svg>
  <div className="reach-map-details">
   <div aria-live="polite"><strong>{selected?.name ?? origin.name}</strong><p>{selected ? illustrativeNote : origin.caption}</p></div>
   <label>{copy.select}<select value={active} onChange={e=>choose(e.target.value)}><option value="origin">{copy.origin}</option>{markets.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
  </div>
 </div>;
}
