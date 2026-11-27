import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Activity } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Find Bus" },
  { to: "/conductor", label: "Conductor" },
  { to: "/how-it-works", label: "How it works" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground"><Activity className="size-5" /></span>
      <span className="font-display text-xl font-bold">Crowd<span className="text-gradient">Flow</span></span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="bg-gradient-brand py-1 text-center text-xs font-semibold text-primary-foreground">Demo prototype · sample data only · no real GPS or official transport data</div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden md:flex items-center gap-1 rounded-full glass p-1">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "bg-secondary !text-foreground" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2 text-xs crowd-low"><span className="size-2 rounded-full bg-lvl animate-pulse-ring" /><span className="text-muted-foreground">Live demo</span></div>
        <button className="md:hidden p-2" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-1">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 hover:bg-secondary">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-xs text-muted-foreground">College hackathon prototype. All buses and crowd data are simulated for demonstration.</p>
      </div>
    </footer>
  );
}
