import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { projectsService } from "@/services/projects";
import { getLocalizedPortfolioProjects } from "@/static/profile";
import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/views/project-detail";

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

async function resolveProject(
  slug: string,
  locale: AppLocale
): Promise<ProjectDetailData | null> {
  try {
    const liveProject = await projectsService.getBySlug(slug, {
      lang: locale,
      next: { revalidate: 30 },
    });
    if (liveProject) {
      return {
        title: liveProject.title,
        slug: liveProject.slug,
        description: liveProject.description,
        context: liveProject.featured
          ? locale === "en"
            ? "Featured Project"
            : "Proyek Pilihan"
          : "Portfolio Project",
        period: String(new Date(liveProject.createdAt).getFullYear()),
        techStack: liveProject.techStack ?? [],
        links: liveProject.links ?? [],
        images: liveProject.images ?? [],
        contentHtml: liveProject.contentHtml ?? null,
        featured: liveProject.featured,
      };
    }
  } catch {
    // Fallback to static portfolio projects when not found or backend unreachable
  }

  const fallback = getLocalizedPortfolioProjects(locale).find(
    (item) => item.slug === slug
  );
  if (!fallback) return null;

  return {
    title: fallback.title,
    slug: fallback.slug,
    description: fallback.description,
    context: fallback.context,
    period: fallback.period,
    techStack: fallback.techStack,
    links: fallback.links ?? [],
    images: fallback.images ?? [],
    contentHtml: fallback.contentHtml ?? null,
    featured: fallback.featured,
  };
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const [project, t] = await Promise.all([
    resolveProject(slug, activeLocale),
    getTranslations({ locale: activeLocale, namespace: "metadata" }),
  ]);

  if (!project) {
    return { title: t("projectNotFound") };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { locale, slug } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  setRequestLocale(activeLocale);

  const project = await resolveProject(slug, activeLocale);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} locale={activeLocale} />;
}
