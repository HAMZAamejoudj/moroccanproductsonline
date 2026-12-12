interface ArtworkProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Original line-art botanical sketches (argan branch, damask rose, prickly
 * pear) — plain hand-authored SVG strokes, not traced or extracted from any
 * reference site or image. Each is its own independently positionable/
 * animatable asset, per the brief's "separate each branch into its own
 * asset" requirement, rather than one flattened background illustration.
 */

export function ArganBranch({ className = "", style }: ArtworkProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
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

export function RoseBranch({ className = "", style }: ArtworkProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <path d="M14 208 C 44 180, 62 150, 78 112 C 92 80, 104 54, 112 24" />
        {/* bloom */}
        <circle cx="118" cy="20" r="14" />
        <path d="M110 12 Q118 4 126 12 Q118 20 110 12 Z" />
        <path d="M106 22 Q118 12 130 22 Q118 32 106 22 Z" />
        <path d="M108 30 Q118 22 128 30 Q118 38 108 30 Z" />
        {/* leaves */}
        <path d="M78 112 C 62 100, 48 94, 32 92" />
        <ellipse cx="30" cy="90" rx="17" ry="9" transform="rotate(-20 30 90)" />
        <path d="M90 86 C 78 72, 68 64, 56 60" />
        <ellipse cx="52" cy="58" rx="16" ry="8" transform="rotate(-25 52 58)" />
        {/* thorns */}
        <path d="M60 150 l-8 -4" />
        <path d="M80 110 l8 -4" />
      </g>
    </svg>
  );
}

export function PricklyPearBranch({ className = "", style }: ArtworkProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <path d="M30 210 C 32 170, 34 140, 40 108" />
        <ellipse cx="46" cy="150" rx="22" ry="34" transform="rotate(8 46 150)" />
        <ellipse cx="34" cy="92" rx="20" ry="32" transform="rotate(-10 34 92)" />
        <ellipse cx="80" cy="70" rx="18" ry="28" transform="rotate(22 80 70)" />
        {/* fruit */}
        <ellipse cx="96" cy="36" rx="10" ry="15" transform="rotate(-8 96 36)" />
        <path d="M96 21 l0 -6" />
        {/* areole dots */}
        <circle cx="40" cy="80" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="30" cy="100" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="50" cy="140" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="40" cy="160" r="1.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function OilDroplet({ className = "", style }: ArtworkProps) {
  return (
    <svg viewBox="0 0 24 36" className={className} style={style} aria-hidden="true">
      <path
        d="M12 2 C 19 14, 21 20, 21 24 C 21 30.5, 16.5 34, 12 34 C 7.5 34, 3 30.5, 3 24 C 3 20, 5 14, 12 2 Z"
        fill="currentColor"
      />
    </svg>
  );
}
