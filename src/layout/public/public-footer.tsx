import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PROFILE } from "@/static/profile";

export function PublicFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-background snap-end">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.brand}.com
        </p>
        <div className="flex items-center gap-6 text-xs font-medium">
          <Link href="/blog" className="hover:text-foreground transition-colors">
            {t("blog")}
          </Link>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="hover:text-foreground transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
