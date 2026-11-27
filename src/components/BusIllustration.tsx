export function BusIllustration() {
  return (
    <div className="relative animate-float">
      <svg viewBox="0 0 420 260" className="w-full drop-shadow-2xl" aria-label="Bus illustration">
        <defs>
          <linearGradient id="bg1" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient>
        </defs>
        <ellipse cx="210" cy="235" rx="170" ry="12" fill="var(--primary)" opacity=".15" />
        <rect x="30" y="40" width="360" height="170" rx="28" fill="url(#bg1)" />
        <rect x="30" y="150" width="360" height="14" fill="var(--background)" opacity=".25" />
        {[0, 1, 2, 3].map((i) => (<rect key={i} x={55 + i * 70} y="62" width="56" height="64" rx="10" fill="var(--background)" opacity=".85" />))}
        {[0, 1, 2, 3].map((i) => (<circle key={i} cx={83 + i * 70} cy="100" r="9" fill={i < 2 ? "var(--low)" : i === 2 ? "var(--moderate)" : "var(--high)"} opacity=".9" />))}
        <rect x="335" y="62" width="40" height="130" rx="10" fill="var(--background)" opacity=".85" />
        <rect x="50" y="50" width="120" height="6" rx="3" fill="var(--background)" opacity=".4" />
        <circle cx="105" cy="212" r="26" fill="var(--background)" /><circle cx="105" cy="212" r="11" fill="var(--muted-foreground)" />
        <circle cx="310" cy="212" r="26" fill="var(--background)" /><circle cx="310" cy="212" r="11" fill="var(--muted-foreground)" />
        <rect x="380" y="170" width="16" height="12" rx="4" fill="var(--moderate)" />
      </svg>
      <div className="glass absolute -left-2 top-4 rounded-2xl px-3 py-2 text-xs crowd-low"><span className="font-bold text-lvl">● LOW</span> · 28% full</div>
      <div className="glass absolute -right-2 bottom-14 rounded-2xl px-3 py-2 text-xs crowd-high"><span className="font-bold text-lvl">● HIGH</span> · 87% full</div>
    </div>
  );
}
