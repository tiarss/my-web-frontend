"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Eye, PenLine, Save } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/helpers/cn";
import { countWords, estimateReadingTime } from "@/helpers/reading-time";
import { slugify } from "@/helpers/slug";
import {
  useCmsPost,
  useCreatePost,
  useUpdatePost,
} from "@/views/cms/hooks/use-cms-posts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const TiptapEditor = dynamic(
  () => import("@/components/editor/tiptap-editor").then((m) => m.TiptapEditor),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[460px] bg-card p-6 animate-pulse" />
    ),
  }
);

interface CmsPostEditorViewProps {
  mode: "create" | "edit";
  postId?: number;
}

export function CmsPostEditorView({ mode, postId }: CmsPostEditorViewProps) {
  const router = useRouter();
  const { data: existingPost, isLoading } = useCmsPost(
    mode === "edit" ? postId : undefined
  );

  const createPost = useCreatePost();
  const updatePost = useUpdatePost();

  const [tab, setTab] = useState<"write" | "preview">("write");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [published, setPublished] = useState(false);
  const [contentJson, setContentJson] = useState<unknown>({
    type: "doc",
    content: [],
  });
  const [contentHtml, setContentHtml] = useState("");
  const [initialized, setInitialized] = useState(mode === "create");

  useEffect(() => {
    if (mode !== "edit" || !existingPost || initialized) return;
    setTitle(existingPost.title);
    setSlug(existingPost.slug);
    setSlugTouched(true);
    setExcerpt(existingPost.excerpt ?? "");
    setPublished(existingPost.published);
    setContentJson(existingPost.contentJson ?? { type: "doc", content: [] });
    setContentHtml(existingPost.contentHtml ?? "");
    setInitialized(true);
  }, [mode, existingPost, initialized]);

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();

    if (title.trim().length < 3) {
      toast.error("Judul minimal 3 karakter");
      return;
    }
    if (slug.trim().length < 3) {
      toast.error("Slug minimal 3 karakter");
      return;
    }

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim() || undefined,
      contentJson,
      contentHtml: contentHtml || "<p></p>",
      published,
    };

    if (mode === "create") {
      createPost.mutate(payload, {
        onSuccess: (created) => {
          router.replace(`/cms/posts/${created.id}`);
        },
      });
    } else if (postId) {
      updatePost.mutate({ id: postId, payload });
    }
  }

  if (mode === "edit" && isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 rounded-lg bg-secondary animate-pulse" />
        <div className="h-[520px] rounded-xl bg-secondary animate-pulse" />
      </div>
    );
  }

  const isSaving = createPost.isPending || updatePost.isPending;
  const words = countWords(contentHtml);
  const readingTime = estimateReadingTime(contentHtml);

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-20 -mx-2 px-2 py-3 bg-background/90 backdrop-blur-md border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/cms/posts"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Posts
          </Link>

          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
            <button
              type="button"
              onClick={() => setTab("write")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                tab === "write"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <PenLine className="h-3.5 w-3.5" />
              Write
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

        <div className="flex flex-wrap items-center gap-3">
          {mode === "edit" && published && slug && (
            <Link href={`/blog/${slug}`} target="_blank">
              <Button type="button" variant="outline" size="sm">
                Lihat Artikel
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </Link>
          )}

          <div className="flex items-center gap-2">
            <Switch
              id="post-published"
              checked={published}
              onCheckedChange={setPublished}
            />
            <Label htmlFor="post-published" className="cursor-pointer">
              {published ? "Published" : "Draft"}
            </Label>
          </div>

          <Button type="submit" size="sm" disabled={isSaving}>
            <Save className="h-4 w-4" />
            {isSaving
              ? "Menyimpan..."
              : mode === "create"
                ? "Simpan Tulisan"
                : "Update Tulisan"}
          </Button>
        </div>
      </div>

      {/* Balanced 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Unified Writing Sheet / Preview */}
        <div className="xl:col-span-8">
          {tab === "write" ? (
            <div className="rounded-xl border border-border bg-card shadow-xs overflow-hidden">
              <div className="px-6 pt-6 pb-4 border-b border-border space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Judul tulisan..."
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full bg-transparent text-2xl sm:text-3xl font-bold tracking-tight text-foreground placeholder:text-neutral-300 focus:outline-none"
                />
                <p className="font-mono text-xs text-muted-foreground truncate">
                  /blog/{slug || "judul-tulisan-kamu"}
                </p>
              </div>

              {initialized && (
                <TiptapEditor
                  embedded
                  initialContent={contentJson}
                  onChange={({ json, html }) => {
                    setContentJson(json);
                    setContentHtml(html);
                  }}
                />
              )}

              <div className="px-6 py-3 border-t border-border bg-background/50 flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>{words} kata</span>
                <span>{readingTime}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-6 sm:p-10 shadow-xs space-y-6">
              <div className="space-y-2 border-b border-border pb-6">
                <p className="font-mono text-xs text-muted-foreground">
                  /blog/{slug || "slug-tulisan"} • {readingTime}
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  {title || "Judul tulisan belum diisi"}
                </h1>
                {excerpt && (
                  <p className="text-base text-muted-foreground">{excerpt}</p>
                )}
              </div>

              <article
                className="prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-code:font-mono prose-code:text-sm"
                dangerouslySetInnerHTML={{
                  __html:
                    contentHtml ||
                    "<p class='text-muted-foreground'>Belum ada konten.</p>",
                }}
              />
            </div>
          )}
        </div>

        {/* Right: Sticky Post Settings Card */}
        <aside className="xl:col-span-4 xl:sticky xl:top-20">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle>Pengaturan Tulisan</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="post-slug">Slug URL</Label>
                <div className="flex items-center rounded-lg border border-input bg-card focus-within:ring-2 focus-within:ring-ring overflow-hidden">
                  <span className="px-2.5 py-2 bg-secondary border-r border-input font-mono text-xs text-muted-foreground shrink-0">
                    /blog/
                  </span>
                  <Input
                    id="post-slug"
                    required
                    placeholder="judul-tulisan-kamu"
                    className="border-0 rounded-none shadow-none font-mono text-xs focus-visible:ring-0"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugify(e.target.value));
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="post-excerpt">Excerpt</Label>
                <Textarea
                  id="post-excerpt"
                  rows={4}
                  placeholder="Ringkasan singkat 1-2 kalimat untuk preview & SEO..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                />
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  Kosongkan untuk auto-generate ~160 karakter dari isi tulisan.
                </p>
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
                  <span className="text-muted-foreground">Jumlah kata</span>
                  <span className="font-mono text-foreground">{words} kata</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Estimasi baca</span>
                  <span className="font-mono text-foreground">{readingTime}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </form>
  );
}
