"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/helpers/cn";

export function LocaleSwitcher({ inverted = false }: { inverted?: boolean }) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  function handleSwitch(nextLocale: AppLocale) {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-[11px] font-mono font-semibold transition-colors",
        inverted
          ? "border border-white/30 bg-white/15 backdrop-blur-md"
          : "border border-border bg-secondary/60"
      )}
    >
      {routing.locales.map((item) => {
        const active = item === locale;
        return (
          <button
            key={item}
            type="button"
            onClick={() => handleSwitch(item)}
            aria-pressed={active}
            className={cn(
              "rounded-full px-2 py-1 uppercase leading-none transition-colors cursor-pointer",
              active
                ? inverted
                  ? "bg-white text-foreground"
                  : "bg-foreground text-white"
                : inverted
                  ? "text-white/80 hover:text-white"
                  : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
