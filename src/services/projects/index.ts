import { apiRequest, type ApiRequestInit } from "@/services";
import type { AppLocale } from "@/i18n/routing";
import type { Project, ProjectLink, ProjectTranslations } from "@/types/api";

export interface CreateProjectPayload {
  title: string;
  slug: string;
  description: string;
  contentJson?: unknown | null;
  contentHtml?: string | null;
  techStack?: string[];
  links?: ProjectLink[];
  images?: string[];
  translations?: ProjectTranslations;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
}

export type UpdateProjectPayload = Partial<CreateProjectPayload>;

export interface ProjectFetchOptions extends ApiRequestInit {
  lang?: AppLocale;
}

export const projectsService = {
  async getPublic(featured?: boolean, options: ProjectFetchOptions = {}) {
    const { lang, ...fetchOptions } = options;
    const params = new URLSearchParams();
    if (featured !== undefined) params.set("featured", String(featured));
    if (lang) params.set("lang", lang);
    const qs = params.toString() ? `?${params.toString()}` : "";
    const res = await apiRequest<Project[]>(`/projects${qs}`, fetchOptions);
    return res.data;
  },

  async getBySlug(slug: string, options: ProjectFetchOptions = {}) {
    const { lang, ...fetchOptions } = options;
    const qs = lang ? `?lang=${lang}` : "";
    const res = await apiRequest<Project>(
      `/projects/${slug}${qs}`,
      fetchOptions
    );
    return res.data;
  },

  async getAdminAll() {
    const res = await apiRequest<Project[]>("/projects/admin/all");
    return res.data;
  },

  async getAdminById(id: number) {
    const res = await apiRequest<Project>(`/projects/admin/${id}`);
    return res.data;
  },

  async create(payload: CreateProjectPayload) {
    const res = await apiRequest<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async update(id: number, payload: UpdateProjectPayload) {
    const res = await apiRequest<Project>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async remove(id: number) {
    const res = await apiRequest<{ id: number }>(`/projects/${id}`, {
      method: "DELETE",
    });
    return res.data;
  },
};
