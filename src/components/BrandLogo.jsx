export default function BrandLogo({ className = 'h-9 w-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
    >
      <defs>
        <linearGradient id="brandCleanBg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E1713" />
          <stop offset="100%" stopColor="#0B0E17" />
        </linearGradient>
        <linearGradient id="brandCleanAccent" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="50%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brandCleanBg)" />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        stroke="url(#brandCleanAccent)"
        strokeWidth="2"
      />

      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        fontStyle="italic"
        fontWeight="700"
        fontSize="29"
        letterSpacing="-1.5"
      >
        <tspan fill="#FAF4EE">D</tspan>
        <tspan fill="url(#brandCleanAccent)">T</tspan>
      </text>
    </svg>
  );
}
