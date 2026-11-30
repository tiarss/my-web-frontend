import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { formatDate } from "@/helpers/date";
import { estimateReadingTime } from "@/helpers/reading-time";
import { PROFILE } from "@/static/profile";

export interface BlogDetailPost {
  title: string;
  slug: string;
  excerpt: string | null;
  contentHtml: string;
  createdAt: string;
  category?: string;
  readingTime?: string;
}

export function BlogDetailView({
  post,
  locale = "id",
}: {
  post: BlogDetailPost;
  locale?: AppLocale;
}) {
  const t = useTranslations("blog");
  const readingTime =
    post.readingTime ?? estimateReadingTime(post.contentHtml, locale);

  return (
    <>
      <ReadingProgress />
      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-6 space-y-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("backToBlog")}
          </Link>

          <header className="space-y-4 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
              {post.category && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-sans font-medium text-primary">
                  {post.category}
                </span>
              )}
              <time>{formatDate(post.createdAt, locale)}</time>
              <span>•</span>
              <span>{readingTime}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-foreground">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
            )}
          </header>

          <article
            className="prose prose-neutral prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-code:font-mono prose-code:text-sm"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <footer className="rounded-2xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">
                {t("writtenBy", { name: PROFILE.name })}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("atCompany", {
                  role: PROFILE.role,
                  company: PROFILE.currentCompany,
                })}
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-white hover:bg-primary transition-colors"
            >
              {t("discussArticle")}
            </Link>
          </footer>
        </div>
      </div>
    </>
  );
}
