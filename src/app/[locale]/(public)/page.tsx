import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { postsService } from "@/services/posts";
import { projectsService } from "@/services/projects";
import { MOCK_POSTS } from "@/static/profile";
import { HomeView } from "@/views/home";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  setRequestLocale(activeLocale);

  const [postsResult, projectsResult] = await Promise.allSettled([
    postsService.getPublic(
      { page: 1, limit: 4 },
      { next: { revalidate: 30 } }
    ),
    projectsService.getPublic(undefined, {
      lang: activeLocale,
      next: { revalidate: 30 },
    }),
  ]);

  const livePosts =
    postsResult.status === "fulfilled" && postsResult.value.items.length > 0
      ? postsResult.value.items
      : MOCK_POSTS;

  const liveProjects =
    projectsResult.status === "fulfilled" && projectsResult.value.length > 0
      ? projectsResult.value
      : undefined;

  return (
    <HomeView
      locale={activeLocale}
      posts={livePosts}
      liveProjects={liveProjects}
    />
  );
}
