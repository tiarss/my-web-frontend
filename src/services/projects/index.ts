import { apiRequest, type ApiRequestInit } from "@/services";
import type { Project, ProjectLink } from "@/types/api";

export interface CreateProjectPayload {
  title: string;
  slug: string;
  description: string;
  contentJson?: unknown | null;
  contentHtml?: string | null;
  techStack?: string[];
  links?: ProjectLink[];
  images?: string[];
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
}

export type UpdateProjectPayload = Partial<CreateProjectPayload>;

export const projectsService = {
  async getPublic(featured?: boolean, fetchOptions: ApiRequestInit = {}) {
    const qs = featured !== undefined ? `?featured=${String(featured)}` : "";
    const res = await apiRequest<Project[]>(`/projects${qs}`, fetchOptions);
    return res.data;
  },

  async getBySlug(slug: string, fetchOptions: ApiRequestInit = {}) {
    const res = await apiRequest<Project>(`/projects/${slug}`, fetchOptions);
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
