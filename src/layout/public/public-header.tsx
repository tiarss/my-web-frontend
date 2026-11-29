"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/helpers/cn";
import { BrandLogo } from "@/components/brand-logo";

const NAV_ITEMS = [
  { label: "Profile", href: "/#profile" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        overHero
          ? "bg-transparent py-5 text-white"
          : "bg-background/85 backdrop-blur-md border-b border-border py-3.5 text-foreground"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="transition-opacity hover:opacity-85"
        >
          <BrandLogo inverted={overHero} />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const active =
              (item.href === "/blog" && pathname.startsWith("/blog")) ||
              (item.href === "/#portfolio" && pathname.startsWith("/projects"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors",
                  overHero
                    ? "text-white/85 hover:text-white"
                    : active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className={cn(
              "hidden sm:inline-flex rounded-full px-4 py-2 text-xs font-semibold transition-all",
              overHero
                ? "bg-foreground text-white hover:bg-neutral-800"
                : "bg-foreground text-white hover:bg-primary"
            )}
          >
            Hubungi Saya
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex md:hidden items-center justify-center rounded-full p-2 transition-colors",
              overHero
                ? "text-white hover:bg-white/15"
                : "text-foreground hover:bg-muted"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md px-6 py-4 space-y-3 text-foreground">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active =
                (item.href === "/blog" && pathname.startsWith("/blog")) ||
                (item.href === "/#portfolio" && pathname.startsWith("/projects"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center rounded-full bg-foreground px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary transition-colors"
          >
            Hubungi Saya
          </Link>
        </div>
      )}
    </header>
  );
}
