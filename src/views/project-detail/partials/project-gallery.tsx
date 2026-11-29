"use client";

import Image from "next/image";
import { useState } from "react";
import { Images } from "lucide-react";
import { cn } from "@/helpers/cn";
import { ProjectImageLightbox } from "@/components/item/project/project-image-lightbox";

interface ProjectGalleryProps {
  title: string;
  images: string[];
}

export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) return null;

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const activeUrl = images[safeIndex];

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label={`Perbesar gambar ${title}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-secondary/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Image
          src={activeUrl}
          alt={`${title} - gambar ${safeIndex + 1}`}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-xs">
          <Images className="h-3.5 w-3.5" />
          {images.length > 1
            ? `${safeIndex + 1} / ${images.length}`
            : "Lihat gambar"}
        </span>
      </button>

      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {images.map((url, idx) => (
            <button
              key={url}
              type="button"
              aria-label={`Pilih gambar ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                idx === safeIndex
                  ? "border-primary opacity-100"
                  : "border-transparent opacity-65 hover:opacity-95"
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

      {lightboxOpen && (
        <ProjectImageLightbox
          title={title}
          images={images}
          initialIndex={safeIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
