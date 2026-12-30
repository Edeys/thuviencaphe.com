export default function BrandLogo({
  className = "size-8 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7.5" fill="#16382b" />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7"
        stroke="#ffffff"
        strokeOpacity="0.14"
      />
      <g transform="translate(16 11.7) rotate(-14)">
        <ellipse cx="0" cy="0" rx="4.4" ry="5.6" fill="#e2855b" />
        <path
          d="M-0.4 -5.0 C0.85 -2.0 -0.85 2.0 0.4 5.0"
          stroke="#16382b"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M15.1 24.0 C12.4 22.4 8.6 22.0 5.7 22.7 L5.7 16.2 C8.7 15.6 12.5 16.7 15.1 19.2 Z"
        fill="#ffffff"
      />
      <path
        d="M16.9 24.0 C19.6 22.4 23.4 22.0 26.3 22.7 L26.3 16.2 C23.3 15.6 19.5 16.7 16.9 19.2 Z"
        fill="#ffffff"
      />
      <path
        d="M5.5 25.0 C9.0 24.3 12.8 24.8 16 26.3 C19.2 24.8 23.0 24.3 26.5 25.0"
        stroke="#c8dbd2"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
