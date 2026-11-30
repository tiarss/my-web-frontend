import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { ProjectLink } from "@/types/api";
import { ProjectGallery } from "@/views/project-detail/partials/project-gallery";

export interface ProjectDetailData {
  title: string;
  slug: string;
  description: string;
  context: string;
  period: string;
  techStack: string[];
  links: ProjectLink[];
  images: string[];
  contentHtml?: string | null;
  featured?: boolean;
}

function hasRichContent(html?: string | null): html is string {
  if (!html) return false;
  const textOnly = html.replace(/<[^>]*>/g, "").trim();
  return textOnly.length > 0;
}

export function ProjectDetailView({
  project,
  locale = "id",
}: {
  project: ProjectDetailData;
  locale?: AppLocale;
}) {
  const t = useTranslations("projectDetail");
  const validLinks = (project.links ?? []).filter((link) =>
    /^https?:\/\//i.test(link.url)
  );
  const showCaseStudy = hasRichContent(project.contentHtml);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 space-y-10">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("backToPortfolio")}
        </Link>

        <header className="space-y-5 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-sans font-medium text-primary">
              {project.context}
            </span>
            <span>{project.period}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-foreground">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
            {project.description}
          </p>

          {validLinks.length > 0 && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {validLinks.map((link, idx) => (
                <a
                  key={`${link.label}-${link.url}-${idx}`}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    idx === 0
                      ? "inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-white hover:bg-primary transition-colors"
                      : "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                  }
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}

          {project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-neutral-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </header>

        <ProjectGallery
          title={project.title}
          images={project.images}
          locale={locale}
        />

        {showCaseStudy && (
          <article
            className="prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-code:font-mono prose-code:text-sm prose-pre:bg-neutral-900 prose-pre:text-neutral-100"
            dangerouslySetInnerHTML={{ __html: project.contentHtml! }}
          />
        )}

        <footer className="rounded-2xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {t("ctaTitle")}
            </p>
            <p className="text-xs text-muted-foreground">{t("ctaSubtitle")}</p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-white hover:bg-primary transition-colors"
          >
            {t("ctaButton")}
          </Link>
        </footer>
      </div>
    </div>
  );
}
