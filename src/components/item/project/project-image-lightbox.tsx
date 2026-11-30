"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/helpers/cn";
import type { AppLocale } from "@/i18n/routing";

interface ProjectImageLightboxProps {
  title: string;
  images: string[];
  initialIndex?: number;
  locale?: AppLocale;
  onClose: () => void;
}

export function ProjectImageLightbox({
  title,
  images,
  initialIndex = 0,
  locale = "id",
  onClose,
}: ProjectImageLightboxProps) {
  const isEn = locale === "en";
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(initialIndex, 0), Math.max(0, images.length - 1))
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (images.length <= 1) return;
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, onClose]);

  const activeUrl = images[activeIndex];
  if (!activeUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? `${title} gallery` : `Galeri ${title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-4xl space-y-3">
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">{title}</h3>
            <p className="font-mono text-xs text-white/70">
              {activeIndex + 1} / {images.length}
            </p>
          </div>
          <button
            type="button"
            aria-label={isEn ? "Close gallery" : "Tutup galeri"}
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
          <Image
            src={activeUrl}
            alt={`${title} - ${isEn ? "image" : "gambar"} ${activeIndex + 1}`}
            fill
            unoptimized
            className="object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label={isEn ? "Previous image" : "Gambar sebelumnya"}
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + images.length) % images.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label={isEn ? "Next image" : "Gambar berikutnya"}
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % images.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((url, idx) => (
              <button
                key={url}
                type="button"
                aria-label={
                  isEn ? `Select image ${idx + 1}` : `Pilih gambar ${idx + 1}`
                }
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer",
                  idx === activeIndex
                    ? "border-primary opacity-100"
                    : "border-transparent opacity-60 hover:opacity-90"
                )}
              >
                <Image
                  src={url}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
