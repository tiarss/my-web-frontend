import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { postsService } from "@/services/posts";
import { MOCK_POSTS } from "@/static/profile";
import { BlogDetailView, type BlogDetailPost } from "@/views/blog-detail";

interface BlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

async function resolvePost(slug: string): Promise<BlogDetailPost | null> {
  try {
    const livePost = await postsService.getBySlug(slug, {
      next: { revalidate: 30 },
    });
    if (livePost) {
      return {
        title: livePost.title,
        slug: livePost.slug,
        excerpt: livePost.excerpt,
        contentHtml: livePost.contentHtml ?? "",
        createdAt: livePost.createdAt,
      };
    }
  } catch {
    // Fallback to mockup posts when not found in backend or backend unreachable
  }

  return MOCK_POSTS.find((item) => item.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const [post, t] = await Promise.all([
    resolvePost(slug),
    getTranslations({ locale: activeLocale, namespace: "metadata" }),
  ]);

  if (!post) {
    return { title: t("postNotFound") };
  }

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  setRequestLocale(activeLocale);

  const post = await resolvePost(slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailView post={post} locale={activeLocale} />;
}
