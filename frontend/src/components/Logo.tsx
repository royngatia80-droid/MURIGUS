type LogoProps = {
  size?: number;
  withWordmark?: boolean;
};

export function Logo({ size = 40, withWordmark = true }: LogoProps) {
  return (
    <div className="logo">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="MURIGUS logo"
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#logo-gradient)" />
        <text
          x="32"
          y="43"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize="30"
          fontWeight="700"
          fill="#ffffff"
          textAnchor="middle"
        >
          M
        </text>
      </svg>
      {withWordmark && <span className="logo-wordmark">MURIGUS</span>}
    </div>
  );
}
