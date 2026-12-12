interface BotanicalSketchProps {
  flip?: boolean;
  className?: string;
}

/**
 * A small original line-art botanical decoration (a simple stylized sprig),
 * hand-drawn as plain SVG strokes here — not traced or copied from any
 * reference image. Purely decorative, aria-hidden.
 *
 * Slides in from its own side of the screen as the nearest ScrollRevealStats
 * ancestor's --reveal custom property goes from 0 to 1, via calc() — a
 * scroll-scrubbed reveal, not a fixed-duration fade.
 */
export function BotanicalSketch({ flip = false, className = "" }: BotanicalSketchProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      style={{
        transform: `${flip ? "scaleX(-1) " : ""}translateX(calc((1 - var(--reveal, 0)) * ${flip ? "140px" : "-140px"}))`,
        opacity: "calc(0.35 + var(--reveal, 0) * 0.65)",
        transition: "opacity 0.1s linear",
        willChange: "transform",
      }}
      aria-hidden="true"
    >
      <g fill="none" stroke="var(--color-obsidian)" strokeWidth="1.5" strokeLinecap="round" opacity="0.55">
        <path d="M10 210 C 40 170, 60 140, 90 100 C 110 72, 130 50, 150 20" />
        <path d="M70 128 C 50 112, 35 100, 20 92" />
        <path d="M70 128 C 55 140, 48 150, 42 165" />
        <ellipse cx="22" cy="90" rx="16" ry="9" transform="rotate(-30 22 90)" />
        <ellipse cx="40" cy="168" rx="15" ry="8" transform="rotate(25 40 168)" />
        <path d="M105 82 C 90 68, 78 60, 64 56" />
        <ellipse cx="60" cy="54" rx="17" ry="9" transform="rotate(-18 60 54)" />
        <path d="M118 62 C 112 46, 112 34, 118 18" />
        <ellipse cx="120" cy="16" rx="9" ry="15" transform="rotate(8 120 16)" />
        <ellipse cx="140" cy="28" rx="8" ry="13" transform="rotate(35 140 28)" />
      </g>
    </svg>
  );
}
