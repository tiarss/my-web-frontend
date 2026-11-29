"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/auth";

export function CmsGuard({ children }: { children: React.ReactNode }) {
  const { isLoading, isError, data: user } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => authService.me(),
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-6 w-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background p-6 text-center">
        <div className="space-y-3">
          <p className="font-mono text-xs text-muted-foreground">404</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Halaman tidak ditemukan
          </h1>
          <p className="text-sm text-muted-foreground">
            Halaman yang kamu cari tidak tersedia.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
