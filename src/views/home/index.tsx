import type { PostListItem } from "@/components/item/post/post-row";
import type { AppLocale } from "@/i18n/routing";
import type { Project } from "@/types/api";
import { HomeScrollSnap } from "./partials/home-scroll-snap";
import { HeroSection } from "./partials/hero-section";
import { AboutSection } from "./partials/about-section";
import { ProjectsSection } from "./partials/projects-section";
import { ExperienceSkillsSection } from "./partials/experience-skills-section";
import { BlogHighlightSection } from "./partials/blog-highlight-section";
import { ContactSection } from "./partials/contact-section";

interface HomeViewProps {
  locale: AppLocale;
  posts?: PostListItem[];
  liveProjects?: Project[];
}

export function HomeView({ locale, posts, liveProjects }: HomeViewProps) {
  return (
    <>
      <HomeScrollSnap />
      <HeroSection />
      <AboutSection locale={locale} />
      <ProjectsSection liveProjects={liveProjects} />
      <ExperienceSkillsSection locale={locale} />
      <BlogHighlightSection locale={locale} posts={posts} />
      <ContactSection />
    </>
  );
}
