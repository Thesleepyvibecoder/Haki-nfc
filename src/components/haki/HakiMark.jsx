/**
 * Flat redraw of the Haki "H" logo: two tapered pillars joined by a link,
 * with tap waves. Interim mark until the final vector logo is supplied.
 * `variant="tap"` fills the pillars with the tap gradient (use sparingly).
 */
import { useId } from "react";

const HakiMark = ({ size = 36, variant = "ink", className = "" }) => {
  const gid = useId();
  const pillar = variant === "tap" ? `url(#${gid})` : "#fff";
  const tile = variant === "light" ? "#fff" : "var(--color-ink)";
  const inner = variant === "light" ? "var(--color-ink)" : pillar;

  return (
    <svg
      className={`hk-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-tap-from)" />
          <stop offset="1" stopColor="var(--color-tap-to)" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={tile} />
      <path d="M12 11h7v15l-7 5z" fill={inner} />
      <path d="M36 37h-7V22l7-5z" fill={inner} />
      <path d="M17 24.5h14" stroke={inner} strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M24 18.5a5 5 0 0 1 5 -5 M24 14.5a9 9 0 0 1 9 -9"
        fill="none"
        stroke={inner}
        strokeWidth="2.4"
        strokeLinecap="round"
        transform="translate(-1 1)"
      />
    </svg>
  );
};

export default HakiMark;
