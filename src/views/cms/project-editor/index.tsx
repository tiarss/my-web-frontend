"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Eye, PenLine, Save } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/helpers/cn";
import { slugify } from "@/helpers/slug";
import type { ProjectLink } from "@/types/api";
import {
  useCmsProject,
  useCreateProject,
  useUpdateProject,
} from "@/views/cms/hooks/use-cms-projects";
import { useDeleteUploadedImage } from "@/views/cms/hooks/use-cms-uploads";
import { ProjectImagesField } from "@/views/cms/project-editor/partials/project-images-field";
import {
  ProjectLinksField,
  type ProjectLinkDraft,
} from "@/views/cms/project-editor/partials/project-links-field";
import { ProjectCard } from "@/components/item/project/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface CmsProjectEditorViewProps {
  mode: "create" | "edit";
  projectId?: number;
}

function createLinkDraft(label = "", url = ""): ProjectLinkDraft {
  return {
    id: crypto.randomUUID(),
    label,
    url,
  };
}

export function CmsProjectEditorView({
  mode,
  projectId,
}: CmsProjectEditorViewProps) {
  const router = useRouter();
  const { data: existingProject, isLoading } = useCmsProject(
    mode === "edit" ? projectId : undefined
  );

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteUploadedImage = useDeleteUploadedImage();
  const sessionUploadedRef = useRef<Set<string>>(new Set());

  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [techInput, setTechInput] = useState("");
  const [links, setLinks] = useState<ProjectLinkDraft[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [sortOrder, setSortOrder] = useState("0");
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);
  const [initialized, setInitialized] = useState(mode === "create");

  useEffect(() => {
    if (mode !== "edit" || !existingProject || initialized) return;
    setTitle(existingProject.title);
    setSlug(existingProject.slug);
    setSlugTouched(true);
    setDescription(existingProject.description);
    setTechInput(existingProject.techStack.join(", "));
    setLinks(
      (existingProject.links ?? []).map((item) =>
        createLinkDraft(item.label, item.url)
      )
    );
    setImages(existingProject.images ?? []);
    setSortOrder(String(existingProject.sortOrder ?? 0));
    setFeatured(existingProject.featured);
    setPublished(existingProject.published);
    setInitialized(true);
  }, [mode, existingProject, initialized]);

  const parsedTechStack = techInput
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const previewLinks: ProjectLink[] = links
    .map((item) => ({ label: item.label.trim(), url: item.url.trim() }))
    .filter((item) => item.label.length > 0 && /^https?:\/\//i.test(item.url));

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  function handleTrackUploadedUrls(urls: string[]) {
    for (const url of urls) {
      sessionUploadedRef.current.add(url);
    }
  }

  function handleRemoveImage(url: string) {
    setImages((prev) => prev.filter((item) => item !== url));

    if (sessionUploadedRef.current.has(url)) {
      sessionUploadedRef.current.delete(url);
      deleteUploadedImage.mutate(url);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isUploadingImages) {
      toast.error("Tunggu proses upload gambar selesai terlebih dahulu");
      return;
    }

    if (title.trim().length < 2) {
      toast.error("Nama project minimal 2 karakter");
      return;
    }
    if (slug.trim().length < 2) {
      toast.error("Slug minimal 2 karakter");
      return;
    }
    if (description.trim().length < 5) {
      toast.error("Deskripsi minimal 5 karakter");
      return;
    }

    const nonEmptyLinks = links
      .map((item) => ({ label: item.label.trim(), url: item.url.trim() }))
      .filter((item) => item.label.length > 0 || item.url.length > 0);

    for (const item of nonEmptyLinks) {
      if (!item.label) {
        toast.error("Setiap link harus memiliki label (mis. Website, GitHub)");
        return;
      }
      if (!/^https?:\/\//i.test(item.url)) {
        toast.error(
          `URL untuk link "${item.label}" harus diawali http:// atau https://`
        );
        return;
      }
    }

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      description: description.trim(),
      techStack: parsedTechStack,
      links: nonEmptyLinks,
      images,
      sortOrder: Number(sortOrder) || 0,
      featured,
      published,
    };

    if (mode === "create") {
      createProject.mutate(payload, {
        onSuccess: (created) => {
          sessionUploadedRef.current.clear();
          router.replace(`/cms/projects/${created.id}`);
        },
      });
    } else if (projectId) {
      updateProject.mutate(
        { id: projectId, payload },
        {
          onSuccess: () => {
            sessionUploadedRef.current.clear();
          },
        }
      );
    }
  }

  if (mode === "edit" && isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 rounded-lg bg-secondary animate-pulse" />
        <div className="h-[480px] rounded-xl bg-secondary animate-pulse" />
      </div>
    );
  }

  const isSaving = createProject.isPending || updateProject.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-20 -mx-2 px-2 py-3 bg-background/90 backdrop-blur-md border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/cms/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Projects
          </Link>

          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
            <button
              type="button"
              onClick={() => setTab("edit")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                tab === "edit"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <PenLine className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                tab === "preview"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch
              id="project-published-top"
              checked={published}
              onCheckedChange={setPublished}
            />
            <Label htmlFor="project-published-top" className="cursor-pointer">
              {published ? "Published" : "Draft"}
            </Label>
          </div>

          <Button type="submit" size="sm" disabled={isSaving || isUploadingImages}>
            <Save className="h-4 w-4" />
            {isSaving
              ? "Menyimpan..."
              : mode === "create"
                ? "Simpan Project"
                : "Update Project"}
          </Button>
        </div>
      </div>

      {/* Balanced 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Main Project Content / Live Card Preview */}
        <div className="xl:col-span-8">
          {tab === "edit" ? (
            <Card className="overflow-hidden">
              <div className="px-6 pt-6 pb-4 border-b border-border space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Nama project..."
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full bg-transparent text-2xl sm:text-3xl font-bold tracking-tight text-foreground placeholder:text-neutral-300 focus:outline-none"
                />
                <p className="font-mono text-xs text-muted-foreground truncate">
                  /projects/{slug || "nama-project"}
                </p>
              </div>

              <CardContent className="p-6 space-y-6">
                <div className="space-y-1.5">
                  <Label htmlFor="project-description">Deskripsi</Label>
                  <Textarea
                    id="project-description"
                    required
                    rows={6}
                    placeholder="Jelaskan masalah yang diselesaikan, peranmu, arsitektur, dan dampaknya..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project-stack">
                    Tech Stack (pisahkan dengan koma)
                  </Label>
                  <Input
                    id="project-stack"
                    placeholder="Next.js, TypeScript, Go (Gin), PostgreSQL"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                  />
                  {parsedTechStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {parsedTechStack.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                <ProjectLinksField links={links} onChange={setLinks} />

                <Separator />

                <ProjectImagesField
                  images={images}
                  onChange={setImages}
                  onUploadedUrls={handleTrackUploadedUrls}
                  onRemoveUrl={handleRemoveImage}
                  onUploadingChange={setIsUploadingImages}
                />
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              <p className="font-mono text-xs text-muted-foreground">
                Preview tampilan kartu di halaman publik:
              </p>
              <ProjectCard
                project={{
                  id: projectId ?? 0,
                  number: "01",
                  title: title || "Nama Project",
                  slug: slug || "nama-project",
                  tagline: "",
                  context: featured ? "Featured Project" : "Portfolio Project",
                  period: String(new Date().getFullYear()),
                  category: featured ? "personal" : "work",
                  description:
                    description ||
                    "Deskripsi project akan tampil di bagian ini.",
                  techStack: parsedTechStack,
                  links: previewLinks,
                  images,
                  featured,
                }}
              />
            </div>
          )}
        </div>

        {/* Right: Sticky Project Settings Card */}
        <aside className="xl:col-span-4 xl:sticky xl:top-20">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle>Pengaturan Project</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="project-slug">Slug</Label>
                <Input
                  id="project-slug"
                  required
                  className="font-mono text-xs"
                  placeholder="cermin"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="project-order">Urutan Tampil (Sort Order)</Label>
                <Input
                  id="project-order"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                />
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  Angka lebih kecil akan tampil lebih dulu di halaman publik.
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <Label
                      htmlFor="project-featured"
                      className="cursor-pointer block"
                    >
                      Featured
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Tampilkan di tab Pilihan beranda
                    </p>
                  </div>
                  <Switch
                    id="project-featured"
                    checked={featured}
                    onCheckedChange={setFeatured}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <Label
                      htmlFor="project-published"
                      className="cursor-pointer block"
                    >
                      Published
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Tampilkan ke pengunjung publik
                    </p>
                  </div>
                  <Switch
                    id="project-published"
                    checked={published}
                    onCheckedChange={setPublished}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={published ? "accent" : "secondary"}>
                    {published ? "Published" : "Draft"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Highlight</span>
                  <Badge variant={featured ? "outline" : "secondary"}>
                    {featured ? "Featured" : "Regular"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Tech Stack</span>
                  <span className="font-mono text-foreground">
                    {parsedTechStack.length} item
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Gambar</span>
                  <span className="font-mono text-foreground">
                    {images.length} gambar
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Links</span>
                  <span className="font-mono text-foreground">
                    {previewLinks.length} link
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </form>
  );
}
