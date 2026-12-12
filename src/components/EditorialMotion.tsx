"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
/** Restrained, reversible photo motion. No scroll capture; text is never hidden. */
export function EditorialMotion() {
 const pathname=usePathname();
 useEffect(()=>{
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const elements=Array.from(document.querySelectorAll<HTMLElement>('main .hero-photography, main .about-hero img, main [data-editorial-photo]'));
   let raf=0;
   const update=()=>{raf=0; const vh=window.innerHeight; for(const el of elements){const r=el.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(vh-r.top)/(vh*.65))); el.style.setProperty('--editorial-shift',`${(1-progress)*18}px`);}};
   for(const el of elements) el.setAttribute('data-editorial-reveal','');
   const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
   window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
   return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(raf)cancelAnimationFrame(raf);for(const el of elements){el.removeAttribute('data-editorial-reveal');el.style.removeProperty('--editorial-shift');}};
 },[pathname]);
 return null;
}
