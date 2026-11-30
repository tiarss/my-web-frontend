import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import type { AppLocale } from "@/i18n/routing";
import {
  getLocalizedEducation,
  PROFILE,
  SKILL_GROUPS,
} from "@/static/profile";

export function AboutSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("about");
  const education = getLocalizedEducation(locale);

  return (
    <section
      id="profile"
      className="min-h-svh flex items-center py-24 sm:py-28 border-b border-border snap-start"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <ScrollReveal className="space-y-12">
          {/* Tier 1: Stacked Headline + Bio */}
          <div className="space-y-6 max-w-3xl">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {t("eyebrow")}
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-foreground">
                {t("headline")}
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
            </div>
          </div>

          {/* Tier 2: Horizontal 3-column Editorial Stat Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
            <div className="py-6 sm:pr-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                {t("expLabel")}
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {PROFILE.yearsExp} {t("expValue")}
              </p>
              <p className="text-xs text-muted-foreground">{t("expSub")}</p>
            </div>

            <div className="py-6 sm:px-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                {t("productsLabel")}
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {t("productsValue")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("productsSub")}
              </p>
            </div>

            <div className="py-6 sm:pl-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                {t("educationLabel")} • {education.period}
              </p>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {education.degree}
              </p>
              <p className="text-xs text-muted-foreground">
                {education.school} — {t("gpaLabel")} {education.gpa}
              </p>
            </div>
          </div>

          {/* Tier 3: 4-column Core Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
