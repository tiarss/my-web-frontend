import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import type { AppLocale } from "@/i18n/routing";
import { getLocalizedExperiences } from "@/static/profile";

export function ExperienceSkillsSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("experience");
  const experiences = getLocalizedExperiences(locale);

  return (
    <section
      id="experience"
      className="min-h-svh flex items-center py-24 sm:py-32 border-b border-border snap-start"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Experience Timeline */}
        <ScrollReveal className="space-y-12">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              {t("eyebrow")}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-foreground">
              {t("headline")}
            </h2>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="font-mono text-xs text-primary">{exp.period}</p>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground">
                    {exp.role}
                  </p>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-foreground">
                    {exp.summary}
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground list-disc pl-4">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
