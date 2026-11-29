"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/helpers/cn";
import { PostRow, type PostListItem } from "@/components/item/post/post-row";
import { MOCK_POSTS } from "@/static/profile";
import type { PaginationMeta } from "@/types/api";

const CATEGORIES = ["Semua", "Engineering", "Case Study", "Product"] as const;

interface BlogViewProps {
  livePosts?: PostListItem[];
  meta?: PaginationMeta;
}

export function BlogView({ livePosts, meta }: BlogViewProps) {
  const isLive = Boolean(livePosts && livePosts.length > 0);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const postsToRender = isLive
    ? livePosts!
    : selectedCategory === "Semua"
      ? MOCK_POSTS
      : MOCK_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 space-y-12">
        <header className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {isLive
              ? "Live • cms-api.tiarlab.com"
              : "Mockup Preview • Publikasikan tulisan di CMS untuk tampil di sini"}
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            Tulisan.
          </h1>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            Catatan teknis seputar rekayasa frontend, arsitektur backend, AI
            workflows, dan pelajaran dari membangun produk nyata.
          </p>

          {!isLive && (
            <div className="flex flex-wrap gap-2 pt-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-foreground text-white"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        <section className="border-t border-border">
          {postsToRender.map((post) => (
            <PostRow key={post.id} post={post} />
          ))}
        </section>

        {isLive && meta && meta.totalPages > 1 && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">
              Halaman {meta.page} dari {meta.totalPages} ({meta.total} tulisan)
            </span>
            <div className="flex items-center gap-2">
              {meta.page > 1 && (
                <Link
                  href={`/blog?page=${meta.page - 1}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </Link>
              )}
              {meta.page < meta.totalPages && (
                <Link
                  href={`/blog?page=${meta.page + 1}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
