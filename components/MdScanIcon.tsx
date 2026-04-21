export default function MdScanIcon({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MdScan scanner icon"
    >
      {/* Scanner body */}
      <rect x="6" y="24" width="52" height="30" rx="3" fill="#222222" />

      {/* Document feed slot on top */}
      <rect x="14" y="18" width="36" height="8" rx="2" fill="#333333" />
      <rect x="18" y="20" width="28" height="4" rx="1" fill="#444444" />

      {/* Paper/document emerging from slot */}
      <rect x="22" y="10" width="20" height="10" rx="1" fill="#F8F8F8" stroke="#7B7B7B" strokeWidth="0.5" />
      <rect x="25" y="13" width="14" height="1" rx="0.5" fill="#CCCCCC" />
      <rect x="25" y="15" width="10" height="1" rx="0.5" fill="#CCCCCC" />

      {/* Scan beam line — green */}
      <rect x="6" y="37" width="52" height="2.5" rx="1" fill="#10b981" opacity="0.9" />
      {/* Beam glow effect */}
      <rect x="6" y="36" width="52" height="4.5" rx="1" fill="#10b981" opacity="0.15" />

      {/* Scanner glass/platen area */}
      <rect x="10" y="28" width="44" height="20" rx="2" fill="#2a2a2a" />

      {/* WiFi/signal arcs — top right, indicating web connection */}
      <path
        d="M50 19 Q53 16 56 19"
        stroke="#10b981"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M47.5 16.5 Q53 11 58.5 16.5"
        stroke="#10b981"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M45 14 Q53 6 61 14"
        stroke="#10b981"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      {/* WiFi dot */}
      <circle cx="53" cy="21.5" r="1.5" fill="#10b981" />

      {/* Control button on scanner body */}
      <circle cx="50" cy="46" r="3" fill="#10b981" opacity="0.8" />
      <circle cx="50" cy="46" r="1.5" fill="#10b981" />

      {/* USB port indicator */}
      <rect x="10" y="48" width="8" height="3" rx="1" fill="#444444" />
    </svg>
  );
}
