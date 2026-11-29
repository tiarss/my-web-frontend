import { postsService } from "@/services/posts";
import { projectsService } from "@/services/projects";
import { MOCK_POSTS } from "@/static/profile";
import { HomeView } from "@/views/home";

export default async function HomePage() {
  const [postsResult, projectsResult] = await Promise.allSettled([
    postsService.getPublic(
      { page: 1, limit: 4 },
      { next: { revalidate: 30 } }
    ),
    projectsService.getPublic(undefined, { next: { revalidate: 30 } }),
  ]);

  const livePosts =
    postsResult.status === "fulfilled" && postsResult.value.items.length > 0
      ? postsResult.value.items
      : MOCK_POSTS;

  const liveProjects =
    projectsResult.status === "fulfilled" && projectsResult.value.length > 0
      ? projectsResult.value
      : undefined;

  return <HomeView posts={livePosts} liveProjects={liveProjects} />;
}
