"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Images } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import type { PortfolioProject } from "@/static/profile";
import { ProjectImageLightbox } from "./project-image-lightbox";

const CARD_LABELS: Record<
  AppLocale,
  {
    projectPrefix: string;
    viewGalleryAria: string;
    imagesCount: (n: number) => string;
    viewImage: string;
    detail: string;
  }
> = {
  id: {
    projectPrefix: "PROYEK",
    viewGalleryAria: "Lihat galeri gambar",
    imagesCount: (n) => `${n} gambar`,
    viewImage: "Lihat gambar",
    detail: "Detail",
  },
  en: {
    projectPrefix: "PROJECT",
    viewGalleryAria: "View image gallery",
    imagesCount: (n) => `${n} images`,
    viewImage: "View image",
    detail: "Details",
  },
};

export function ProjectCard({
  project,
  locale = "id",
}: {
  project: PortfolioProject;
  locale?: AppLocale;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const images = project.images ?? [];
  const coverImage = images[0];
  const links = (project.links ?? []).filter((link) =>
    /^https?:\/\//i.test(link.url)
  );
  const labels = CARD_LABELS[locale];
  const detailHref =
    locale === "en"
      ? `/en/projects/${project.slug}`
      : `/projects/${project.slug}`;

  return (
    <>
      <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:border-neutral-300 hover:shadow-sm">
        <div className="space-y-4">
          {coverImage && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`${labels.viewGalleryAria} ${project.title}`}
            >
              <Image
                src={coverImage}
                alt={project.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                <Images className="h-3 w-3" />
                {images.length > 1
                  ? labels.imagesCount(images.length)
                  : labels.viewImage}
              </span>
            </button>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-medium text-primary">
              {labels.projectPrefix} {project.number}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {project.period}
            </span>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {project.context}
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              <Link
                href={detailHref}
                className="hover:underline underline-offset-4"
              >
                {project.title}
              </Link>
            </h3>
            {project.tagline && (
              <p className="mt-1.5 text-base font-medium text-neutral-700">
                {project.tagline}
              </p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line line-clamp-4">
            {project.description}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-neutral-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
            {links.map((link, idx) => (
              <a
                key={`${link.label}-${link.url}-${idx}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={
                  idx === 0
                    ? "inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    : "inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                }
              >
                {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <Link
              href={detailHref}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary transition-colors"
            >
              {labels.detail} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>

      {lightboxOpen && images.length > 0 && (
        <ProjectImageLightbox
          title={project.title}
          images={images}
          locale={locale}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
