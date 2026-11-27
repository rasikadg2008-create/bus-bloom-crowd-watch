/** Side view of a low-floor city bus, seated + standing silhouettes, on a moving road. */
export function BusIllustration() {
  const seated = [0, 1, 2, 3, 4, 5];
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 640 230" className="w-full animate-sway" role="img" aria-label="City bus with seated and standing passengers">
        <defs>
          <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--ink-line)" /><stop offset="1" stopColor="var(--ink)" />
          </linearGradient>
        </defs>
        {/* body */}
        <path d="M30 40 Q30 20 52 20 H590 Q616 20 620 46 L624 160 Q624 178 606 178 H40 Q30 178 30 166 Z" fill="var(--ink-foreground)" />
        <rect x="30" y="140" width="594" height="10" fill="var(--signal)" />
        {/* destination sign */}
        <rect x="520" y="28" width="90" height="18" rx="3" fill="var(--ink)" />
        <text x="565" y="41" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="11" fill="var(--signal)">21A TECH PK</text>
        {/* windows */}
        {seated.map((i) => (
          <g key={i}>
            <rect x={50 + i * 72} y="54" width="62" height="64" rx="6" fill="url(#glass)" />
            {/* seated head + shoulders */}
            <circle cx={81 + i * 72} cy="92" r="8" fill="var(--ink-muted)" opacity=".75" />
            <rect x={68 + i * 72} y="102" width="26" height="16" rx="7" fill="var(--ink-muted)" opacity=".75" />
          </g>
        ))}
        {/* door with standing passengers */}
        <rect x="488" y="54" width="52" height="120" rx="4" fill="url(#glass)" />
        <line x1="514" y1="56" x2="514" y2="172" stroke="var(--ink-foreground)" strokeWidth="2" />
        {[500, 528].map((x) => (
          <g key={x} fill="var(--signal)" opacity=".9">
            <circle cx={x} cy="76" r="7" /><rect x={x - 8} y="86" width="16" height="44" rx="7" />
          </g>
        ))}
        {/* windscreen */}
        <path d="M552 54 H604 Q612 54 613 64 L616 128 H552 Z" fill="url(#glass)" />
        <rect x="604" y="150" width="14" height="8" rx="2" fill="var(--moderate)" />
        {/* wheels */}
        {[120, 520].map((x) => (
          <g key={x}>
            <circle cx={x} cy="178" r="30" fill="var(--ink)" />
            <circle cx={x} cy="178" r="13" fill="var(--ink-muted)" />
            <circle cx={x} cy="178" r="4" fill="var(--ink)" />
          </g>
        ))}
      </svg>
      <div className="mt-1 h-[3px] w-full road-lines animate-drive opacity-70" />
    </div>
  );
}
