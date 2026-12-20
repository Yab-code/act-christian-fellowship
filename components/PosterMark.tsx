// The logo's two shapes, drawn as giant outlines behind poster headers:
// the arch (a doorway) and the disc with its cross. Same coordinates as
// LogoMark, so the proportions match the real logo exactly.

const ARCH =
  "M232 857V350A278 278 0 0 1 788 350V857Z M313 776V349A197 197 0 0 1 707 349V776Z";
const CROSS = "M862 71H943V240H1116V321H943V861H862V321H689V240H862Z";

const VIEW = {
  full: "222 62 1091 808",
  arch: "222 62 576 805",
  disc: "502 61 810 810",
} as const;

export type PosterMarkShape = keyof typeof VIEW;

export default function PosterMark({ shape, className }: { shape: PosterMarkShape; className?: string }) {
  const id = `pm-${shape}`;
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 3, vectorEffect: "non-scaling-stroke" } as const;
  return (
    <svg
      viewBox={VIEW[shape]}
      className={`poster-mark poster-mark-${shape} ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      {shape === "full" && (
        <defs>
          {/* In the logo the disc bites into the arch; keep that gap. */}
          <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1535" height="1131">
            <rect width="1535" height="1131" fill="white" />
            <circle cx="907" cy="466" r="434" fill="black" />
          </mask>
        </defs>
      )}
      {shape !== "disc" && <path d={ARCH} fillRule="evenodd" {...line} mask={shape === "full" ? `url(#${id})` : undefined} />}
      {shape !== "arch" && (
        <>
          <circle cx="907" cy="466" r="395" {...line} />
          <path d={CROSS} {...line} />
        </>
      )}
    </svg>
  );
}
