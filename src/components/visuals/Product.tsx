/** Original illustrated product (skincare bottle) used in service visuals. Not a client product. */
export function ProductBottle({ className, enhanced = false }: { className?: string; enhanced?: boolean }) {
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden>
      <defs>
        <linearGradient id={enhanced ? "glassE" : "glassP"} x1="0" x2="1">
          <stop offset="0" stopColor={enhanced ? "#2a2a2a" : "#cfcfcf"} />
          <stop offset="0.45" stopColor={enhanced ? "#4a4a4a" : "#efefef"} />
          <stop offset="0.55" stopColor={enhanced ? "#5a5a5a" : "#f7f7f7"} />
          <stop offset="1" stopColor={enhanced ? "#1a1a1a" : "#bdbdbd"} />
        </linearGradient>
      </defs>
      {/* dropper */}
      <rect x="47" y="4" width="26" height="34" rx="11" fill={enhanced ? "#111" : "#9a9a9a"} />
      <rect x="40" y="36" width="40" height="22" rx="4" fill={enhanced ? "#FFD600" : "#b0b0b0"} />
      {/* body */}
      <rect x="18" y="56" width="84" height="156" rx="20" fill={`url(#${enhanced ? "glassE" : "glassP"})`} />
      <rect x="30" y="104" width="60" height="62" rx="6" fill={enhanced ? "#FFD600" : "#ffffff"} />
      <text x="60" y="132" textAnchor="middle" style={{ fontFamily: "var(--font-manrope)" }} fontWeight="800" fontSize="13" fill="#0b0b0b">GLOW</text>
      <text x="60" y="148" textAnchor="middle" style={{ fontFamily: "var(--font-inter)" }} fontSize="7" fill="#0b0b0b" opacity="0.7">VITAMIN SERUM</text>
      <rect x="26" y="66" width="6" height="130" rx="3" fill="#fff" opacity={enhanced ? 0.18 : 0.5} />
    </svg>
  );
}
