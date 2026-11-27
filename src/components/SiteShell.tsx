import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/search", label: "Find a bus" },
  { to: "/how-it-works", label: "How it works" },
] as const;

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M8 21c4 0 4-10 8-10s4 10 8 10" fill="none" stroke="var(--signal)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="8" cy="21" r="2.2" fill="var(--signal)" /><circle cx="24" cy="21" r="2.2" fill="var(--signal)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-ink">
      <LogoMark className="size-8" />
      <span className="font-display text-[1.35rem] font-bold tracking-tight text-foreground">CrowdFlow</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "!text-foreground font-medium" }}>{n.label}</Link>
          ))}
          <Link to="/conductor" className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90">Conductor console</Link>
        </nav>
        <button className="p-2 md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-5 py-2 md:hidden">
          {[...NAV, { to: "/conductor", label: "Conductor console" } as const].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="border-b border-border py-3 text-base last:border-0">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="max-w-md text-xs leading-relaxed text-muted-foreground">Prototype for demonstration. All buses and passenger figures are sample data — no live GPS or official transport feeds are used.</p>
      </div>
    </footer>
  );
}
