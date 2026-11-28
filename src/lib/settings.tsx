import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DICTS, type Lang, type TKey } from "./i18n";

type Theme = "light" | "dark";
interface Ctx { lang: Lang; setLang: (l: Lang) => void; theme: Theme; setTheme: (t: Theme) => void; t: (k: TKey) => string }
const SettingsCtx = createContext<Ctx | null>(null);
const KEY = "crowdflow-settings";

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangS] = useState<Lang>("en");
  const [theme, setThemeS] = useState<Theme>("light");
  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(KEY) ?? "{}"); if (s.lang && DICTS[s.lang as Lang]) setLangS(s.lang); if (s.theme === "dark") setThemeS("dark"); } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = lang;
  }, [theme, lang]);
  const save = (l: Lang, th: Theme) => { try { localStorage.setItem(KEY, JSON.stringify({ lang: l, theme: th })); } catch { /* ignore */ } };
  const value: Ctx = {
    lang, theme,
    setLang: (l) => { setLangS(l); save(l, theme); },
    setTheme: (th) => { setThemeS(th); save(lang, th); },
    t: (k) => DICTS[lang][k] ?? DICTS.en[k],
  };
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}

export function useSettings() {
  const c = useContext(SettingsCtx);
  if (!c) throw new Error("useSettings must be inside SettingsProvider");
  return c;
}
