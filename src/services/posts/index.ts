import { apiRequest, type ApiRequestInit } from "@/services";
import type { PaginatedData, Post } from "@/types/api";

export interface CreatePostPayload {
  title: string;
  slug: string;
  excerpt?: string;
  contentJson: unknown;
  contentHtml: string;
  published?: boolean;
}

export type UpdatePostPayload = Partial<CreatePostPayload>;

export interface PaginationParams {
  page?: number;
  limit?: number;
}

function toQueryString(params: PaginationParams): string {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export const postsService = {
  async getPublic(
    params: PaginationParams = {},
    fetchOptions: ApiRequestInit = {}
  ) {
    const res = await apiRequest<PaginatedData<Post>>(
      `/posts${toQueryString(params)}`,
      fetchOptions
    );
    return res.data;
  },

  async getBySlug(slug: string, fetchOptions: ApiRequestInit = {}) {
    const res = await apiRequest<Post>(
      `/posts/${encodeURIComponent(slug)}`,
      fetchOptions
    );
    return res.data;
  },

  async getAdminAll(params: PaginationParams = {}) {
    const res = await apiRequest<PaginatedData<Post>>(
      `/posts/admin/all${toQueryString(params)}`
    );
    return res.data;
  },

  async getAdminById(id: number) {
    const res = await apiRequest<Post>(`/posts/admin/${id}`);
    return res.data;
  },

  async create(payload: CreatePostPayload) {
    const res = await apiRequest<Post>("/posts", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async update(id: number, payload: UpdatePostPayload) {
    const res = await apiRequest<Post>(`/posts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async remove(id: number) {
    const res = await apiRequest<{ id: number }>(`/posts/${id}`, {
      method: "DELETE",
    });
    return res.data;
  },
};
