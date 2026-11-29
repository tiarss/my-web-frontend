"use client";

import { useEffect } from "react";

export function HomeScrollSnap() {
  useEffect(() => {
    const html = document.documentElement;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const classes = ["snap-y", "snap-proximity", "md:snap-mandatory"];
    if (!prefersReduced) {
      classes.push("scroll-smooth");
    }

    html.classList.add(...classes);

    return () => {
      html.classList.remove(...classes);
    };
  }, []);

  return null;
}
