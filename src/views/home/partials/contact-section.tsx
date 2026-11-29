import { ArrowUpRight, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PROFILE } from "@/static/profile";

export function ContactSection() {
  return (
    <section id="contact" className="min-h-svh flex items-center py-24 sm:py-32 snap-start">
      <div className="mx-auto w-full max-w-6xl px-6">
        <ScrollReveal className="rounded-3xl border border-border bg-card p-8 sm:p-14 lg:p-16 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              05 / Mari Berdiskusi
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-foreground">
              Produk berikutnya bermula dari kebutuhan Anda.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
              Ceritakan produk atau sistem yang ingin Anda bangun. Mari
              bicarakan bagaimana saya bisa berkontribusi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.contact.email}
            </a>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
