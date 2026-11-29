"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, FolderKanban, Plus } from "lucide-react";
import { formatDateId } from "@/helpers/date";
import { useCmsPosts } from "@/views/cms/hooks/use-cms-posts";
import { useCmsProjects } from "@/views/cms/hooks/use-cms-projects";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CmsOverviewView() {
  const { data: postsData, isLoading: postsLoading } = useCmsPosts(1, 50);
  const { data: projectsData, isLoading: projectsLoading } = useCmsProjects();

  const posts = postsData?.items ?? [];
  const totalPosts = postsData?.meta.total ?? 0;
  const publishedPosts = posts.filter((p) => p.published).length;
  const draftPosts = posts.filter((p) => !p.published).length;
  const recentPosts = posts.slice(0, 5);

  const projects = projectsData ?? [];
  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.published).length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const recentProjects = projects.slice(0, 4);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground">
            Ringkasan tulisan dan portofolio di tiarlab.com.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/cms/posts/new">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              New Post
            </Button>
          </Link>
          <Link href="/cms/projects/new">
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Posts</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {postsLoading ? "—" : totalPosts}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Semua artikel di database
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Posts Published</CardDescription>
            <CardTitle className="text-3xl font-bold text-primary">
              {postsLoading ? "—" : publishedPosts}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Tampil di halaman /blog
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Posts Draft</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {postsLoading ? "—" : draftPosts}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Belum dipublikasikan
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Projects</CardDescription>
            <CardTitle className="text-3xl font-bold">
              {projectsLoading ? "—" : totalProjects}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {projectsLoading
              ? "Memuat..."
              : `${publishedProjects} published • ${featuredProjects} featured`}
          </CardContent>
        </Card>
      </div>

      {/* Two-Column Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Tulisan Terbaru</CardTitle>
              <CardDescription>
                Klik tulisan untuk langsung lanjut mengedit.
              </CardDescription>
            </div>
            <Link href="/cms/posts">
              <Button variant="ghost" size="sm">
                Lihat semua
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {postsLoading ? (
              <div className="space-y-2">
                <div className="h-12 rounded-lg bg-secondary animate-pulse" />
                <div className="h-12 rounded-lg bg-secondary animate-pulse" />
              </div>
            ) : recentPosts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
                <FileText className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Belum ada tulisan. Mulai tulis artikel pertamamu!
                </p>
                <Link href="/cms/posts/new">
                  <Button size="sm">Tulis Sekarang</Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/cms/posts/${post.id}`}
                    className="flex items-center justify-between gap-4 py-3 hover:bg-background/70 px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {post.title}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        /{post.slug} • {formatDateId(post.createdAt)}
                      </p>
                    </div>
                    <Badge variant={post.published ? "accent" : "secondary"}>
                      {post.published ? "Published" : "Draft"}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Proyek Terbaru</CardTitle>
              <CardDescription>
                Atur project yang tampil di halaman depan.
              </CardDescription>
            </div>
            <Link href="/cms/projects">
              <Button variant="ghost" size="sm">
                Lihat semua
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {projectsLoading ? (
              <div className="space-y-2">
                <div className="h-12 rounded-lg bg-secondary animate-pulse" />
                <div className="h-12 rounded-lg bg-secondary animate-pulse" />
              </div>
            ) : recentProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
                <FolderKanban className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Belum ada project di database CMS.
                </p>
                <Link href="/cms/projects/new">
                  <Button size="sm">Tambah Project</Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {recentProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/cms/projects/${project.id}`}
                    className="flex items-center justify-between gap-4 py-3 hover:bg-background/70 px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {project.title}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {project.techStack.slice(0, 3).join(" • ") || project.slug}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.featured && (
                        <Badge variant="outline">Featured</Badge>
                      )}
                      <Badge variant={project.published ? "accent" : "secondary"}>
                        {project.published ? "Published" : "Draft"}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Preview Banner */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-sm">Preview Halaman Publik</CardTitle>
            <CardDescription>
              Tulisan atau proyek yang sudah Published otomatis muncul di situs publik.
            </CardDescription>
          </div>
          <Link href="/blog" target="_blank">
            <Button variant="outline" size="sm">
              Buka Blog
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
      </Card>
    </div>
  );
}
