"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Images } from "lucide-react";
import type { PortfolioProject } from "@/static/profile";
import { ProjectImageLightbox } from "./project-image-lightbox";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const images = project.images ?? [];
  const coverImage = images[0];
  const links = (project.links ?? []).filter((link) =>
    /^https?:\/\//i.test(link.url)
  );

  return (
    <>
      <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:border-neutral-300 hover:shadow-sm">
        <div className="space-y-4">
          {coverImage && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Lihat galeri gambar ${project.title}`}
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
                  ? `${images.length} gambar`
                  : "Lihat gambar"}
              </span>
            </button>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-medium text-primary">
              PROYEK {project.number}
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
                href={`/projects/${project.slug}`}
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
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary transition-colors"
            >
              Detail <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>

      {lightboxOpen && images.length > 0 && (
        <ProjectImageLightbox
          title={project.title}
          images={images}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
