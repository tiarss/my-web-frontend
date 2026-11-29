import type { Metadata } from "next";
import { postsService } from "@/services/posts";
import { BlogView } from "@/views/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Catatan teknis dan tulisan seputar rekayasa web, mobile, backend, dan AI.",
};

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { page: pageParam } = await searchParams;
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
