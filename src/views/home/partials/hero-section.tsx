"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PROFILE } from "@/static/profile";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sky = skyRef.current;
    const portrait = portraitRef.current;
    if (!section || !sky || !portrait) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(sky, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(portrait, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90svh] flex items-center overflow-hidden bg-[#4BA0EA] snap-start"
    >
      {/* Photographic sky & clouds backdrop */}
      <div
        ref={skyRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-sky.jpg"
          alt=""
          className="h-full w-full object-cover object-center scale-105"
        />
      </div>

      {/* Subtle directional scrim for crisp white typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1c66c4]/45 via-[#3082df]/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1a5fb8]/25 via-transparent to-black/10"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {PROFILE.name} • {PROFILE.location}
            </div>

            <h1 className="hero-stagger text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03] text-white">
              {t("headline")}
            </h1>

            <p className="hero-stagger max-w-lg text-base sm:text-lg leading-relaxed text-white/90">
              {t("subtitle")}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800"
              >
                {t("viewPortfolio")}
                <ArrowDownRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/25"
              >
                {t("readWriting")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Proportional Revolut-style Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              ref={portraitRef}
              className="hero-stagger relative w-full max-w-[310px] sm:max-w-[340px] aspect-[4/5] rounded-[28px] overflow-hidden border border-white/55 shadow-2xl bg-[#67b4f4] will-change-transform"
            >
              <img
                src="/images/hero-tiar.jpg?v=2"
                alt={PROFILE.name}
                className="h-full w-full object-cover object-[50%_10%]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

              {/* Floating status card at bottom of frame (away from face) */}
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 text-neutral-900 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono uppercase tracking-wider text-[10px]">
                    {t("currentRole")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {t("active")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight">
                    {t("roleTitle")}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {PROFILE.currentCompany} • {PROFILE.yearsExp}{" "}
                    {t("yearsExpSuffix")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
