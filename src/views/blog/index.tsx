"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/helpers/cn";
import { PostRow, type PostListItem } from "@/components/item/post/post-row";
import { MOCK_POSTS } from "@/static/profile";
import type { PaginationMeta } from "@/types/api";

const CATEGORIES = ["Engineering", "Case Study", "Product"] as const;

interface BlogViewProps {
  livePosts?: PostListItem[];
  meta?: PaginationMeta;
}

export function BlogView({ livePosts, meta }: BlogViewProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("blog");

  const isLive = Boolean(livePosts && livePosts.length > 0);
  const allLabel = t("allCategory");
  const [selectedCategory, setSelectedCategory] = useState<string>("__ALL__");

  const filterOptions = [
    { id: "__ALL__", label: allLabel },
    ...CATEGORIES.map((category) => ({ id: category, label: category })),
  ];

  const postsToRender = isLive
    ? livePosts!
    : selectedCategory === "__ALL__"
      ? MOCK_POSTS
      : MOCK_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 space-y-12">
        <header className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {isLive ? t("liveBadge") : t("mockBadge")}
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            {t("headline")}
          </h1>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            {t("subtitle")}
          </p>

          {!isLive && (
            <div className="flex flex-wrap gap-2 pt-2">
              {filterOptions.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-foreground text-white"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        <section className="border-t border-border">
          {postsToRender.map((post) => (
            <PostRow key={post.id} post={post} locale={locale} />
          ))}
        </section>

        {isLive && meta && meta.totalPages > 1 && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">
              {t("pagination", {
                page: meta.page,
                totalPages: meta.totalPages,
                total: meta.total,
              })}
            </span>
            <div className="flex items-center gap-2">
              {meta.page > 1 && (
                <Link
                  href={`/blog?page=${meta.page - 1}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  {t("prev")}
                </Link>
              )}
              {meta.page < meta.totalPages && (
                <Link
                  href={`/blog?page=${meta.page + 1}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  {t("next")}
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
