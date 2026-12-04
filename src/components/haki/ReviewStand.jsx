/**
 * Drawn Haki Google-review stand (front plate + kickstand).
 * Pass a changing `fireKey` to play the tap ripple once per change.
 * The ring centre is at (85, 150) in the 200×300 viewBox: other
 * components use RING_POS to aim a phone at it.
 */
import { useId } from "react";
import "./haki.css";

export const RING_POS = { x: 85 / 200, y: 150 / 300 };

const Star = ({ x }) => (
  <path
    transform={`translate(${x} 222)`}
    d="M0 -6.5l1.9 4.3 4.6.4-3.5 3.1 1 4.5L0 3.4l-4 2.4 1-4.5-3.5-3.1 4.6-.4z"
    fill="var(--color-gold)"
  />
);

const ReviewStand = ({ fireKey = 0, title = "Tap to review us", className = "" }) => {
  const id = useId();

  return (
    <svg
      className={`hk-stand ${className}`}
      viewBox="0 0 200 300"
      role="img"
      aria-label="Haki Google review stand with an NFC tap point"
    >
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#23283f" />
          <stop offset="1" stopColor="#0b0d18" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-tap-from)" />
          <stop offset="1" stopColor="var(--color-tap-to)" />
        </linearGradient>
      </defs>

      {/* Contact shadow on the counter */}
      <ellipse cx="96" cy="292" rx="92" ry="7" fill="#0b0d18" opacity="0.2" />

      {/* Kickstand behind the plate */}
      <path d="M128 290 L170 96 L186 96 L150 290 Z" fill="#141829" />
      <path d="M170 96 L186 96 L184 104 L169 104 Z" fill="#2a2f47" />

      {/* Front plate */}
      <rect x="10" y="12" width="150" height="278" rx="16" fill={`url(#${id}p)`} />
      <rect
        x="10.75"
        y="12.75"
        width="148.5"
        height="276.5"
        rx="15.25"
        fill="none"
        stroke="#3a4060"
        strokeWidth="1.5"
      />
      {/* Top light edge */}
      <path d="M26 13.5 H144" stroke="#5a628a" strokeWidth="1.5" strokeLinecap="round" />

      {/* Brand row */}
      <g transform="translate(70 34)">
        <rect width="30" height="30" rx="8" fill="#fff" />
        <path d="M7.5 7h4.4v9.4l-4.4 3.1z" fill="var(--color-ink)" />
        <path d="M22.5 23h-4.4v-9.4l4.4-3.1z" fill="var(--color-ink)" />
        <path d="M10.6 15.3h8.8" stroke="var(--color-ink)" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <text x="85" y="88" fill="#fff" textAnchor="middle" fontSize="13" fontWeight="600">
        {title}
      </text>

      {/* Tap point */}
      <circle cx="85" cy="150" r="30" fill="none" stroke={`url(#${id}t)`} strokeWidth="2.5" />
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path d="M80 140a14 14 0 0 1 0 20" />
        <path d="M87 134a22 22 0 0 1 0 32" opacity="0.7" />
      </g>
      {fireKey > 0 && (
        <g key={fireKey} fill="none" stroke={`url(#${id}t)`} strokeWidth="2">
          <circle className="hk-ring" cx="85" cy="150" r="30" />
          <circle className="hk-ring" cx="85" cy="150" r="30" />
          <circle className="hk-ring" cx="85" cy="150" r="30" />
        </g>
      )}

      {/* Review row */}
      <Star x={57} />
      <Star x={71} />
      <Star x={85} />
      <Star x={99} />
      <Star x={113} />
      <text x="85" y="250" fill="#aeb3c8" textAnchor="middle" fontSize="11">
        Review us on Google
      </text>
    </svg>
  );
};

export default ReviewStand;
