import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PostRow, type PostListItem } from "@/components/item/post/post-row";
import { MOCK_POSTS } from "@/static/profile";

export function BlogHighlightSection({
  posts = MOCK_POSTS,
}: {
  posts?: PostListItem[];
}) {
  return (
    <section
      id="writing"
      className="min-h-svh flex items-center py-24 sm:py-32 border-b border-border snap-start"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <ScrollReveal className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                04 / Writing
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-foreground">
                Catatan &amp; Tulisan.
              </h2>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Lihat semua tulisan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border-t border-border">
            {posts.map((post) => (
              <PostRow key={post.id} post={post} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
