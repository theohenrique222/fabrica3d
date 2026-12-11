import { cn } from "@/src/lib/utils";

export type WireframeVariant = "vase" | "module" | "orb" | "lattice";

type WireframeObjectProps = {
  variant: WireframeVariant;
  className?: string;
};

const STROKE_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const LATTICE_CORNERS = ["M62 76V58h18", "M240 58h18v18", "M258 164v18h-18", "M80 182H62v-18"];

export function WireframeObject({ variant, className }: WireframeObjectProps) {
  return (
    <svg
      viewBox="0 0 320 240"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
    >
      {variant === "vase" ? (
        <g {...STROKE_PROPS}>
          <ellipse cx="160" cy="194" rx="58" ry="13" opacity="0.35" />
          <path d="M102 194c-7-44 21-86 39-116h38c18 30 46 72 39 116Z" />
          <ellipse cx="160" cy="78" rx="19" ry="6" stroke="var(--gold)" />
          <g opacity="0.32">
            <path d="M105 166c36 14 74 14 110 0" />
            <path d="M109 140c34 13 68 13 102 0" />
            <path d="M117 114c28 11 58 11 86 0" />
            <path d="M129 90c20 8 42 8 62 0" />
          </g>
          <path d="M102 194c36 14 80 14 116 0" opacity="0.4" />
          <path d="M126 210H194" stroke="var(--gold)" opacity="0.45" />
        </g>
      ) : null}

      {variant === "module" ? (
        <g {...STROKE_PROPS}>
          <path d="m160 34 92 50-92 50-92-50 92-50Z" />
          <path d="m68 84 92 50 92-50" stroke="var(--gold)" opacity="0.75" />
          <path d="M68 84v62l92 50 92-50V84" />
          <path d="M160 134v62" opacity="0.35" />
          <path d="m114 59 92 50M206 59l-92 50" opacity="0.25" />
          <path d="M92 176h-24v-40M228 176h24v-40" opacity="0.35" />
          <circle cx="160" cy="84" r="7" />
        </g>
      ) : null}

      {variant === "orb" ? (
        <g {...STROKE_PROPS}>
          <circle cx="160" cy="112" r="62" />
          <ellipse cx="160" cy="112" rx="62" ry="21" opacity="0.45" />
          <ellipse
            cx="160"
            cy="112"
            rx="62"
            ry="21"
            stroke="var(--gold)"
            opacity="0.55"
            transform="rotate(54 160 112)"
          />
          <circle cx="160" cy="112" r="31" opacity="0.4" />
          <path d="M160 174v28M118 214h84" />
          <path d="M160 50v-14M160 188v-8" opacity="0.35" />
          <circle cx="211" cy="73" r="4" fill="currentColor" stroke="none" />
        </g>
      ) : null}

      {variant === "lattice" ? (
        <g {...STROKE_PROPS}>
          <path d="M62 58h196v124H62Z" opacity="0.35" />
          <path d="m62 58 196 124M258 58 62 182" opacity="0.22" />
          <rect x="139" y="98" width="42" height="42" transform="rotate(45 160 119)" />
          <circle cx="160" cy="119" r="42" stroke="var(--gold)" opacity="0.7" />
          <path d="M160 66v106M107 119h106" opacity="0.4" />
          {LATTICE_CORNERS.map((corner) => (
            <path key={corner} d={corner} stroke="var(--gold)" opacity="0.5" />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
