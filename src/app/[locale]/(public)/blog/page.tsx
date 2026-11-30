import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { postsService } from "@/services/posts";
import { BlogView } from "@/views/blog";

interface BlogPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({
    locale: activeLocale,
    namespace: "metadata",
  });

  return {
    title: t("blogTitle"),
    description: t("blogDescription"),
  };
}

export default async function BlogPage({
  params,
  searchParams,
}: BlogPageProps) {
  const [{ locale }, { page: pageParam }] = await Promise.all([
    params,
    searchParams,
  ]);
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  setRequestLocale(activeLocale);

  const page = Math.max(1, Number(pageParam) || 1);

  try {
    const data = await postsService.getPublic(
      { page, limit: 10 },
      { next: { revalidate: 30 } }
    );
    return <BlogView livePosts={data.items} meta={data.meta} />;
  } catch {
    return <BlogView />;
  }
}
