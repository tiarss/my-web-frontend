"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { cn } from "@/helpers/cn";
import type { Project } from "@/types/api";
import {
  useCmsProjects,
  useDeleteProject,
  useUpdateProject,
} from "@/views/cms/hooks/use-cms-projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

type ProjectFilter = "all" | "published" | "draft" | "featured";

const FILTER_TABS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Draft" },
  { id: "featured", label: "Featured" },
];

export function CmsProjectsView() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);

  const { data: projects, isLoading } = useCmsProjects();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const filteredProjects = useMemo(() => {
    const list = projects ?? [];
    const query = search.trim().toLowerCase();

    return list.filter((project) => {
      if (filter === "published" && !project.published) return false;
      if (filter === "draft" && project.published) return false;
      if (filter === "featured" && !project.featured) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, search, filter]);

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteProject.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Kelola portofolio, urutan tampil, dan status featured.
          </p>
        </div>

        <Link href="/cms/projects/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama atau tech stack..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-foreground text-white"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">
              <div className="h-14 rounded-lg bg-secondary animate-pulse" />
              <div className="h-14 rounded-lg bg-secondary animate-pulse" />
            </div>
          ) : !projects || projects.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                Belum ada project tersimpan di database.
              </p>
              <Link href="/cms/projects/new">
                <Button size="sm">Tambah Project Pertama</Button>
              </Link>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-muted-foreground">
                Tidak ada project yang cocok dengan filter saat ini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {project.images?.[0] && (
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                        {project.images.length > 1 && (
                          <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 py-0.5 font-mono text-[10px] leading-none text-white">
                            +{project.images.length - 1}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/cms/projects/${project.id}`}
                          className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {project.title}
                        </Link>
                        <Badge variant={project.published ? "accent" : "secondary"}>
                          {project.published ? "Published" : "Draft"}
                        </Badge>
                        {project.featured && (
                          <Badge variant="outline">Featured</Badge>
                        )}
                        {(project.translations?.en?.title ||
                          project.translations?.en?.description ||
                          project.translations?.en?.contentHtml) && (
                          <Badge variant="secondary" className="font-mono">
                            EN
                          </Badge>
                        )}
                        {(project.links ?? [])
                          .filter((link) => /^https?:\/\//i.test(link.url))
                          .slice(0, 3)
                          .map((link, idx) => (
                            <a
                              key={`${link.label}-${link.url}-${idx}`}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary/40 px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-primary transition-colors"
                              title={link.url}
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        {(project.links ?? []).filter((link) =>
                          /^https?:\/\//i.test(link.url)
                        ).length > 3 && (
                          <span className="font-mono text-[10px] text-muted-foreground">
                            +
                            {(project.links ?? []).filter((link) =>
                              /^https?:\/\//i.test(link.url)
                            ).length - 3}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        Featured
                      </span>
                      <Switch
                        aria-label={`Toggle featured ${project.title}`}
                        checked={project.featured}
                        disabled={updateProject.isPending}
                        onCheckedChange={(checked) =>
                          updateProject.mutate({
                            id: project.id,
                            payload: { featured: checked },
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        Publish
                      </span>
                      <Switch
                        aria-label={`Toggle publish ${project.title}`}
                        checked={project.published}
                        disabled={updateProject.isPending}
                        onCheckedChange={(checked) =>
                          updateProject.mutate({
                            id: project.id,
                            payload: { published: checked },
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Link href={`/cms/projects/${project.id}`}>
                        <Button variant="outline" size="icon" title="Edit">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        title="Hapus"
                        className="text-muted-foreground hover:text-destructive"
                        disabled={deleteProject.isPending}
                        onClick={() => setDeleteTarget(project)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Project?"
        description={`Project "${deleteTarget?.title ?? ""}" akan dihapus permanen dari database.`}
        isLoading={deleteProject.isPending}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
