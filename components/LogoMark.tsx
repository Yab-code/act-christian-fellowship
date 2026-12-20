// The ACT Christian Fellowship mark (arch + disc with a cross), redrawn as SVG
// from public/images/logo-bg-07.png so it can sit on any background.
// Coordinates follow the original 1535 x 1131 artwork.

const ARCH =
  "M232 857V350A278 278 0 0 1 788 350V857Z M313 776V349A197 197 0 0 1 707 349V776Z";

/** Static mark with transparent cut-outs. The arch uses currentColor. */
export default function LogoMark({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="222 62 1091 808" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={`${id}-arch`} maskUnits="userSpaceOnUse" x="0" y="0" width="1535" height="1131">
          <rect width="1535" height="1131" fill="white" />
          <circle cx="907" cy="466" r="434" fill="black" />
        </mask>
        <mask id={`${id}-disc`} maskUnits="userSpaceOnUse" x="0" y="0" width="1535" height="1131">
          <rect width="1535" height="1131" fill="white" />
          <rect x="862" y="40" width="81" height="860" fill="black" />
          <rect x="689" y="240" width="427" height="81" fill="black" />
        </mask>
      </defs>
      <path d={ARCH} fillRule="evenodd" fill="currentColor" mask={`url(#${id}-arch)`} />
      <circle cx="907" cy="466" r="395" fill="var(--orange)" mask={`url(#${id}-disc)`} />
    </svg>
  );
}

/**
 * The mark painted in layers on the navy logo background, so each part can be
 * animated on its own (used by the loading splash only).
 */
export function LogoMarkLayered({ className }: { className?: string }) {
  return (
    <svg viewBox="180 40 1175 1030" className={className} role="img" aria-label="ACT Christian Fellowship">
      <path className="splash-arch" d={ARCH} fillRule="evenodd" fill="#fff" />
      <g className="splash-disc">
        <circle cx="907" cy="466" r="434" fill="var(--splash-bg)" />
        <circle cx="907" cy="466" r="395" fill="var(--orange)" />
      </g>
      <rect className="splash-cross-v" x="862" y="60" width="81" height="820" fill="var(--splash-bg)" />
      <rect className="splash-cross-h" x="689" y="240" width="427" height="81" fill="var(--splash-bg)" />
      <text
        className="splash-word"
        x="767"
        y="1025"
        textAnchor="middle"
        fill="#fff"
        fontSize="86"
        fontWeight="400"
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        ACT Christian Fellowship
      </text>
    </svg>
  );
}
