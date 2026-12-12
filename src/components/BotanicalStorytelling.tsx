"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/site";
import { WORLD_LAND_PATH, WORLD_BORDERS_PATH, WORLD_MAP_VIEWBOX, PROJECTED_POINTS } from "@/data/world-geography";

export interface BotanicalStorytellingCopy {
  introLine1: string;
  introLine2: string;
  message: string;
  exitLabel: string;
}
interface Props {
  copy: BotanicalStorytellingCopy;
  heightVh?: number;
  isRtl?: boolean;
  locale?: Locale;
  showMap?: boolean;
}
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const phase = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (v: number) => v * v * (3 - 2 * v);
// Pure, reversible motion: the same scroll position always gives the same scene.
export function storyFrame(p: number) {
  p = clamp(p);
  const enter = ease(phase(p, .13, .49));
  const exit = ease(phase(p, .63, .82));
  const second = ease(phase(p, .22, .53));
  return {
    intro: 1 - ease(phase(p, .10, .29)),
    introY: -42 * phase(p, .10, .29),
    left: -112 + 112 * enter - 112 * exit,
    right: 112 - 112 * enter + 112 * exit,
    lowerLeft: -115 + 115 * second - 115 * exit,
    lowerRight: 115 - 115 * second + 115 * exit,
    art: 1 - ease(phase(p, .72, .84)),
    droplet: ease(phase(p, .14, .28)) * (1 - ease(phase(p, .78, .90))),
    dropY: -12 + 106 * phase(p, .14, .82),
    message: ease(phase(p, .35, .51)) * (1 - ease(phase(p, .66, .78))),
    messageY: 24 * (1 - phase(p, .35, .51)),
    pins: ease(phase(p, .77, .87)) * (1 - ease(phase(p, .96, 1))),
    map: ease(phase(p, .84, .94)) * (1 - ease(phase(p, .98, 1))),
    close: ease(phase(p, .94, 1)),
  };
}
const artPath = "/assets/botanical/";
const markerKeys = ["morocco", "unitedStates", "brazil", "france", "southAfrica", "unitedArabEmirates", "india", "china", "australia"];

export function BotanicalStorytelling({ copy, heightVh = 320, isRtl = false, locale = isRtl ? "ar" : "en", showMap = false }: Props) {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const wrapper = wrapperRef.current, stage = stageRef.current;
    if (!wrapper || !stage) return;
    const header = document.querySelector("header");
    let raf = 0;
    const update = () => {
      raf = 0;
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      wrapper.style.setProperty("--story-header", `${headerHeight}px`);
      const rect = wrapper.getBoundingClientRect();
      const stageHeight = stage.getBoundingClientRect().height;
      if (stageHeight === 0) {
        const mobile = ease(clamp((window.innerHeight * .85 - rect.top) / (window.innerHeight * .60)));
        wrapper.style.setProperty("--story-mobile-enter", String(mobile));
        return;
      }
      const travel = rect.height - stageHeight;
      const p = travel > 0 ? clamp((headerHeight - rect.top) / travel) : 0;
      const frame = storyFrame(p);
      Object.entries(frame).forEach(([key, val]) => stage.style.setProperty(`--story-${key}`, String(val)));
      stage.dataset.progress = p.toFixed(4);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(schedule);
    ro.observe(wrapper); if (header) ro.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => { ro.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={wrapperRef} className="botanical-story" style={{ "--story-distance": `${Math.max(100, heightVh - 100)}svh` } as React.CSSProperties} dir={isRtl ? "rtl" : "ltr"}>
      {/* The visual scene is decorative; the same text is provided once as normal HTML below. */}
      <div ref={stageRef} className="botanical-stage" aria-hidden="true">
        <div className="story-art story-art-argan"><img src={`${artPath}argan.webp`} alt="Argan tree branch illustration" width={600} height={800} draggable={false} /></div>
        <div className="story-art story-art-rose"><img src={`${artPath}rose.webp`} alt="Moroccan rose illustration" width={700} height={800} draggable={false} /></div>
        <div className="story-art story-art-cactus"><img src={`${artPath}prickly-pear.webp`} alt="Prickly pear cactus illustration" width={630} height={819} draggable={false} /></div>
        <div className="story-art story-art-argan-secondary"><img src={`${artPath}argan.webp`} alt="Argan tree branch illustration" width={600} height={800} draggable={false} /></div>
        <div className="story-scene story-intro"><div>{copy.introLine1}<br />{copy.introLine2}</div></div>
        <div className="story-droplet"><span /><svg width="30" height="42" viewBox="0 0 30 42"><path fill="currentColor" d="M15 1C12 12 1 22 1 28a14 14 0 0 0 28 0C29 22 18 12 15 1Z"/></svg></div>
        <div className="story-scene story-message"><div><span className="story-overline">{copy.exitLabel}</span>{copy.message}</div></div>
        {showMap && <svg className="story-map" viewBox={`0 0 ${WORLD_MAP_VIEWBOX.width} ${WORLD_MAP_VIEWBOX.height}`} aria-hidden="true">
          <g className="story-map-land"><path d={WORLD_LAND_PATH} fill="#d8c8ba"/><path d={WORLD_BORDERS_PATH} fill="none" stroke="#ad9887" strokeWidth=".45"/></g>
          <g className="story-map-pins">{markerKeys.map(key => { const [x,y] = PROJECTED_POINTS[key]; return <circle key={key} cx={x} cy={y} r={key === "morocco" ? 9 : 4.5} fill="#a51c20" stroke="#f5eee6" strokeWidth="1.2"/>; })}</g>
        </svg>}
        <div className="story-scene story-close"><div>{copy.exitLabel}</div></div>
      </div>
      <div className="story-accessible"><h2>{copy.introLine1} {copy.introLine2}</h2><p>{copy.message}</p></div>
      <div className="story-static-art" aria-hidden="true"><img src={`${artPath}argan.webp`} alt="Argan tree branch illustration"/><img src={`${artPath}rose.webp`} alt="Moroccan rose illustration"/><img src={`${artPath}prickly-pear.webp`} alt="Prickly pear cactus illustration"/></div>
      <div className="story-end"><Link href={localePath(locale, "/products")} className="story-cta">{copy.exitLabel} <span aria-hidden="true">↗</span></Link></div>
    </section>
  );
}
