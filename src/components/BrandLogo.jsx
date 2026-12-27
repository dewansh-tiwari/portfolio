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
        <linearGradient id="brandDtOrange" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="52%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <linearGradient id="brandDtShine" x1="12" y1="4" x2="52" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brandDtOrange)" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brandDtShine)" />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        stroke="#1F1612"
        strokeOpacity="0.16"
        strokeWidth="2"
      />

      <path
        d="M14.5 18.5H26C33.8 18.5 38.6 23.8 38.6 32C38.6 40.2 33.8 45.5 26 45.5H14.5V18.5ZM20.8 24.4V39.6H25.7C30.1 39.6 32.3 36.8 32.3 32C32.3 27.2 30.1 24.4 25.7 24.4H20.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M35.5 18.5H50.5V24.4H45.6V45.5H39.4V24.4H35.5V18.5Z"
        fill="#1F1612"
      />
    </svg>
  );
}
