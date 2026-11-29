import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsService } from "@/services/projects";
import { PORTFOLIO_PROJECTS } from "@/static/profile";
import {
  ProjectDetailView,
  type ProjectDetailData,
} from "@/views/project-detail";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function resolveProject(slug: string): Promise<ProjectDetailData | null> {
  try {
    const liveProject = await projectsService.getBySlug(slug, {
      next: { revalidate: 30 },
    });
    if (liveProject) {
      return {
        title: liveProject.title,
        slug: liveProject.slug,
        description: liveProject.description,
        context: liveProject.featured ? "Featured Project" : "Portfolio Project",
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

  const fallback = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);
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
  const { slug } = await params;
  const project = await resolveProject(slug);

  if (!project) {
    return { title: "Project tidak ditemukan" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await resolveProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}
