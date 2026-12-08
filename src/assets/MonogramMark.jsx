export default function MonogramMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="akViolet" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#21102F" />
          <stop offset="55%" stopColor="#4A1F70" />
          <stop offset="100%" stopColor="#7137A8" />
        </linearGradient>
        <linearGradient id="akAccent" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DF91" />
          <stop offset="100%" stopColor="#D8B4FE" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#akViolet)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#F5DF91"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M18.5 46L28.2 18H33L42.5 46H37.8L35.7 39.2H25.3L23.2 46H18.5ZM26.6 35.1H34.4L30.5 22.7L26.6 35.1Z"
        fill="#F5DF91"
      />
      <path
        d="M44.5 18H49V46H44.5V34.6L38.2 41.2L35.5 38.2L44.5 28.8V18Z"
        fill="url(#akAccent)"
        fillOpacity="0.92"
      />
    </svg>
  );
}
