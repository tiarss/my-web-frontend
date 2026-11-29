import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PROFILE, SKILL_GROUPS } from "@/static/profile";

export function AboutSection() {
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
                01 / Profile &amp; Skills
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-foreground">
                {PROFILE.aboutHeadline}
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Tier 2: Horizontal 3-column Editorial Stat Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
            <div className="py-6 sm:pr-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                Pengalaman
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {PROFILE.yearsExp} Tahun
              </p>
              <p className="text-xs text-muted-foreground">
                Web, Mobile, Backend &amp; AI Workflows
              </p>
            </div>

            <div className="py-6 sm:px-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                Produk &amp; Sistem
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                9+ Proyek
              </p>
              <p className="text-xs text-muted-foreground">
                Personal, Client, App Store &amp; Google Play
              </p>
            </div>

            <div className="py-6 sm:pl-6 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                Pendidikan • {PROFILE.education.period}
              </p>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {PROFILE.education.degree}
              </p>
              <p className="text-xs text-muted-foreground">
                {PROFILE.education.school} — IPK {PROFILE.education.gpa}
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
