interface AtomMarkProps {
  size?: number;
  className?: string;
}

export function AtomMark({ size = 34, className = '' }: AtomMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`atom-electric-mark shrink-0 ${className}`.trim()}
    >
      <g className="atom-electric-rings">
        <ellipse
          cx="60"
          cy="60"
          rx="48"
          ry="18"
          transform="rotate(30 60 60)"
          stroke="var(--accent-readable)"
          strokeWidth="3.2"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="60"
          cy="60"
          rx="48"
          ry="18"
          transform="rotate(-30 60 60)"
          stroke="var(--accent-readable)"
          strokeWidth="3.2"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="60"
          cy="60"
          rx="48"
          ry="18"
          transform="rotate(90 60 60)"
          stroke="var(--accent-readable)"
          strokeWidth="3.2"
          strokeOpacity="0.9"
        />
      </g>
      <circle
        cx="60"
        cy="60"
        r="20"
        fill="var(--bg-surface)"
        fillOpacity="0.92"
        stroke="var(--accent-readable)"
        strokeWidth="2.2"
      />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fill="var(--accent-readable)"
        fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
        fontWeight="700"
        fontSize="13.5"
        letterSpacing="1"
      >
        JRVW
      </text>
    </svg>
  );
}
