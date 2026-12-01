"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/helpers/cn";
import type { AppLocale } from "@/i18n/routing";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ProjectCard } from "@/components/item/project/project-card";
import {
  getLocalizedPortfolioProjects,
  type PortfolioProject,
} from "@/static/profile";
import type { Project } from "@/types/api";

type ProjectFilter = "featured" | "work" | "all";

function mapLiveProjects(
  items: Project[],
  locale: AppLocale
): PortfolioProject[] {
  return items.map((item, idx) => ({
    id: item.id,
    number: String(idx + 1).padStart(2, "0"),
    title: item.title,
    slug: item.slug,
    tagline: "",
    context: item.featured
      ? locale === "en"
        ? "Featured Project"
        : "Proyek Pilihan"
      : locale === "en"
        ? "Portfolio Project"
        : "Proyek Portofolio",
    period: String(new Date(item.createdAt).getFullYear()),
    category: item.featured ? "personal" : "work",
    description: item.description,
    contentHtml: item.contentHtml ?? null,
    techStack: item.techStack,
    links: item.links ?? [],
    images: item.images ?? [],
    featured: item.featured,
  }));
}

export function ProjectsSection({
  liveProjects,
}: {
  liveProjects?: Project[];
}) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("portfolio");

  const isLive = Boolean(liveProjects && liveProjects.length > 0);
  const allProjects = isLive
    ? mapLiveProjects(liveProjects!, locale)
    : getLocalizedPortfolioProjects(locale);

  const [filter, setFilter] = useState<ProjectFilter>("featured");

  const featuredCount = allProjects.filter((p) => p.featured).length;
  const workCount = allProjects.filter((p) => p.category === "work").length;

  const filterOptions: { id: ProjectFilter; label: string }[] = isLive
    ? [
        ...(featuredCount > 0
          ? [
              {
                id: "featured" as const,
                label: `${t("filterFeatured")} (${featuredCount})`,
              },
            ]
          : []),
        { id: "all" as const, label: `${t("filterAll")} (${allProjects.length})` },
      ]
    : [
        { id: "featured", label: `${t("filterFeatured")} (${featuredCount})` },
        { id: "work", label: `${t("filterWork")} (${workCount})` },
        { id: "all", label: `${t("filterAll")} (${allProjects.length})` },
      ];

  const activeFilter =
    isLive && featuredCount === 0 && filter === "featured" ? "all" : filter;

  const visibleProjects = allProjects.filter((project) => {
    if (activeFilter === "featured") return project.featured;
    if (activeFilter === "work") return project.category === "work";
    return true;
  });

  return (
    <section
      id="portfolio"
      className="min-h-svh flex items-center py-24 sm:py-32 border-b border-border snap-start"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <ScrollReveal className="space-y-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {t("eyebrow")}
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-foreground">
                {t("headline")}
              </h2>
              <p className="text-sm text-muted-foreground max-w-md">
                {t("subtitle")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => {
                const active = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFilter(option.id)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-foreground text-white"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
