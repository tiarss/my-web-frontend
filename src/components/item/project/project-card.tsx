import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/static/profile";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:border-neutral-300 hover:shadow-sm">
      <div className="space-y-4">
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
            {project.title}
          </h3>
          {project.tagline && (
            <p className="mt-1.5 text-base font-medium text-neutral-700">
              {project.tagline}
            </p>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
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

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Repo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Kunjungi <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
