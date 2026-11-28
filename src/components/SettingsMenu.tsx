import { useState } from "react";
import { MoreVertical, Languages, Moon, Sun, Info, Check } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useSettings } from "@/lib/settings";
import { LANGS, GUIDE, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SettingsMenu() {
  const { t, lang, setLang, theme, setTheme } = useSettings();
  const [about, setAbout] = useState(false);
  const [guideLang, setGuideLang] = useState<Lang>(lang);
  const g = GUIDE[guideLang];
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label={t("menu.settings")} className="grid size-10 place-items-center rounded-full hover:bg-secondary">
          <MoreVertical className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuLabel>{t("menu.settings")}</DropdownMenuLabel>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger><Languages className="mr-2 size-4" />{t("menu.language")}</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {LANGS.map((l) => (
                <DropdownMenuItem key={l.code} onClick={() => setLang(l.code)}>
                  <Check className={cn("mr-2 size-4", lang === l.code ? "opacity-100" : "opacity-0")} />{l.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="mr-2 size-4" /> : <Moon className="mr-2 size-4" />}
            {t("menu.theme")}: {theme === "dark" ? t("theme.dark") : t("theme.light")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => { setGuideLang(lang); setAbout(true); }}><Info className="mr-2 size-4" />{t("menu.about")}</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={about} onOpenChange={setAbout}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle className="font-display text-2xl">{g.title}</DialogTitle></DialogHeader>
          <div>
            <p className="eyebrow mb-2 text-muted-foreground">{GUIDE_LANG_LABEL[guideLang]}</p>
            <div className="flex flex-wrap gap-2">
              {LANGS.map((l) => (
                <button key={l.code} type="button" onClick={() => setGuideLang(l.code)} className={cn("rounded-full border px-3 py-1 text-sm", guideLang === l.code ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary")}>{l.name}</button>
              ))}
            </div>
          </div>
          <ol className="mt-2 space-y-3">
            {g.steps.map((s, i) => (
              <li key={i} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold text-primary">{i + 1}</span><span className="pt-0.5 text-sm leading-relaxed">{s}</span></li>
            ))}
          </ol>
        </DialogContent>
      </Dialog>
    </>
  );
}

const GUIDE_LANG_LABEL: Record<Lang, string> = { en: "Guide language", ta: "வழிகாட்டி மொழி", hi: "गाइड की भाषा", fr: "Langue du guide", pt: "Idioma do guia" };
