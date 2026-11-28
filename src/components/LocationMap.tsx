import { useEffect, useState } from "react";
import { LocateFixed, MapPin } from "lucide-react";
import { useSettings } from "@/lib/settings";

const CHENNAI = { lat: 13.0827, lng: 80.2707 };

export function LocationMap({ className = "" }: { className?: string }) {
  const { t } = useSettings();
  const [pos, setPos] = useState(CHENNAI);
  const [live, setLive] = useState(false);
  const locate = () => {
    if (!("geolocation" in navigator)) return;
    navigator.geolocation.getCurrentPosition((p) => { setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); setLive(true); }, () => setLive(false), { timeout: 8000 });
  };
  useEffect(locate, []);
  const d = 0.012;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${pos.lng - d},${pos.lat - d},${pos.lng + d},${pos.lat + d}&layer=mapnik&marker=${pos.lat},${pos.lng}`;
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-card ${className}`}>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="size-4 shrink-0 text-primary" />
          <div className="min-w-0"><p className="text-sm font-semibold">{t("map.title")}</p><p className="truncate text-xs text-muted-foreground">{live ? t("map.live") : t("map.approx")}</p></div>
        </div>
        <button type="button" onClick={locate} className="flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium hover:bg-muted"><LocateFixed className="size-3.5" />{t("map.locate")}</button>
      </div>
      <iframe title={t("map.title")} src={src} className="h-56 w-full border-0 sm:h-72" loading="lazy" />
    </div>
  );
}
