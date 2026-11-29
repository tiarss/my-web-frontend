"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/helpers/cn";
import { authService } from "@/services/auth";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const CMS_NAV_ITEMS = [
  { label: "Overview", href: "/cms", icon: LayoutDashboard, exact: true },
  { label: "Posts", href: "/cms/posts", icon: FileText, exact: false },
  { label: "Projects", href: "/cms/projects", icon: FolderKanban, exact: false },
];

export function CmsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => authService.me(),
    retry: false,
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear();
      toast.success("Berhasil logout");
      router.replace("/");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal logout");
    },
  });

  function isActive(href: string, exact: boolean) {
    return exact ? pathname === href : pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col border-r border-border bg-card shrink-0">
        <div className="flex h-14 items-center justify-between px-4 border-b border-border">
          <Link href="/cms" className="transition-opacity hover:opacity-85">
            <BrandLogo showStudio size="sm" />
          </Link>
          <Link
            href="/"
            target="_blank"
            title="Lihat situs publik"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {CMS_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 space-y-3">
          <Separator />
          <div className="px-2">
            <p className="font-mono text-[11px] text-muted-foreground">
              Signed in as
            </p>
            <p className="truncate text-xs font-medium text-foreground">
              {user?.email}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-destructive"
            disabled={logoutMutation.isPending}
            onClick={() => logoutMutation.mutate()}
          >
            <LogOut className="h-4 w-4" />
            {logoutMutation.isPending ? "Keluar..." : "Logout"}
          </Button>
        </div>
      </aside>

      {/* Mobile Top Nav */}
      <header className="md:hidden sticky top-0 z-30 border-b border-border bg-card px-4 py-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <Link href="/cms" className="transition-opacity hover:opacity-85">
            <BrandLogo showStudio size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Button
              variant="outline"
              size="sm"
              disabled={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto">
          {CMS_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium shrink-0 transition-colors",
                  active
                    ? "bg-accent text-primary"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 min-w-0 p-6 md:p-8 lg:p-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
