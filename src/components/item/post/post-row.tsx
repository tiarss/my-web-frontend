import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { formatDate } from "@/helpers/date";

export interface PostListItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  createdAt: string;
  category?: string;
  readingTime?: string;
}

export function PostRow({
  post,
  locale = "id",
}: {
  post: PostListItem;
  locale?: AppLocale;
}) {
  const defaultReadLabel = locale === "en" ? "Read" : "Baca";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block py-6 border-b border-border transition-colors"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <div className="flex items-center gap-3 shrink-0 md:w-44">
          <time className="font-mono text-xs text-muted-foreground">
            {formatDate(post.createdAt, locale)}
          </time>
          {post.category && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-primary">
              {post.category}
            </span>
          )}
        </div>

        <div className="flex-1 space-y-1.5">
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">
          <span>{post.readingTime ?? defaultReadLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
