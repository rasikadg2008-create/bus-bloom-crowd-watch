import { Link } from "@tanstack/react-router";
import { useSettings } from "@/lib/settings";
import { SettingsMenu } from "./SettingsMenu";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--ink)" />
      <path d="M8 21c4 0 4-10 8-10s4 10 8 10" fill="none" stroke="var(--signal)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="8" cy="21" r="2.2" fill="var(--signal)" /><circle cx="24" cy="21" r="2.2" fill="var(--signal)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <LogoMark className="size-8" />
      <span className="font-display text-[1.35rem] font-bold tracking-tight text-foreground">CrowdFlow</span>
    </Link>
  );
}

export function Header() {
  const { t } = useSettings();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <div className="flex items-center gap-1 sm:gap-6">
          <nav className="hidden items-center gap-6 md:flex">
            <Link to="/search" className="text-sm text-muted-foreground hover:text-foreground" activeProps={{ className: "!text-foreground font-medium" }}>{t("nav.find")}</Link>
            <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-foreground" activeProps={{ className: "!text-foreground font-medium" }}>{t("nav.how")}</Link>
          </nav>
          <Link to="/conductor" className="rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-ink-foreground hover:opacity-90 sm:text-sm">{t("nav.conductor")}</Link>
          <SettingsMenu />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="max-w-md text-xs leading-relaxed text-muted-foreground">Prototype for demonstration. All buses and ticket figures are sample data — no official transport feeds are used.</p>
      </div>
    </footer>
  );
}
