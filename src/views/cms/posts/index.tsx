"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { cn } from "@/helpers/cn";
import { formatDateId } from "@/helpers/date";
import type { Post } from "@/types/api";
import {
  useCmsPosts,
  useDeletePost,
  useUpdatePost,
} from "@/views/cms/hooks/use-cms-posts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

type StatusFilter = "all" | "published" | "draft";

const STATUS_TABS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Draft" },
];

export function CmsPostsView() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null);

  const { data, isLoading } = useCmsPosts(page, 10);
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  const items = data?.items ?? [];
  const meta = data?.meta;

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((post) => {
      if (statusFilter === "published" && !post.published) return false;
      if (statusFilter === "draft" && post.published) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.slug.toLowerCase().includes(query)
      );
    });
  }, [items, search, statusFilter]);

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deletePost.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Posts</h1>
          <p className="text-sm text-muted-foreground">
            Tulis, edit, dan atur status publikasi artikel blog.
          </p>
        </div>

        <Link href="/cms/posts/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari judul atau slug..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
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
              <div className="h-12 rounded-lg bg-secondary animate-pulse" />
              <div className="h-12 rounded-lg bg-secondary animate-pulse" />
              <div className="h-12 rounded-lg bg-secondary animate-pulse" />
            </div>
          ) : items.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                Belum ada tulisan sama sekali.
              </p>
              <Link href="/cms/posts/new">
                <Button size="sm">Buat Tulisan Pertama</Button>
              </Link>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Tidak ada tulisan yang cocok dengan filter saat ini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredItems.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/cms/posts/${post.id}`}
                        className="truncate text-sm font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                      <Badge variant={post.published ? "accent" : "secondary"}>
                        {post.published ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground truncate">
                      /blog/{post.slug} • {formatDateId(post.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="flex items-center gap-2 mr-1">
                      <span className="text-xs text-muted-foreground">
                        Publish
                      </span>
                      <Switch
                        aria-label={`Toggle publish ${post.title}`}
                        checked={post.published}
                        disabled={updatePost.isPending}
                        onCheckedChange={(checked) =>
                          updatePost.mutate({
                            id: post.id,
                            payload: { published: checked },
                          })
                        }
                      />
                    </div>

                    {post.published && (
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        title="Lihat artikel publik"
                      >
                        <Button variant="outline" size="icon">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    )}

                    <Link href={`/cms/posts/${post.id}`}>
                      <Button variant="outline" size="icon" title="Edit">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                    </Link>

                    <Button
                      variant="outline"
                      size="icon"
                      title="Hapus"
                      className="text-muted-foreground hover:text-destructive"
                      disabled={deletePost.isPending}
                      onClick={() => setDeleteTarget(post)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono">
            Halaman {meta.page} dari {meta.totalPages} ({meta.total} tulisan)
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= meta.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Tulisan?"
        description={`Tulisan "${deleteTarget?.title ?? ""}" akan dihapus permanen dari database.`}
        isLoading={deletePost.isPending}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
