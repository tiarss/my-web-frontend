// Singleton API response types matching cms-api.tiarlab.com

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: unknown;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedData<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  contentJson?: unknown;
  contentHtml?: string;
  published: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectTranslation {
  title?: string;
  description?: string;
  contentJson?: unknown | null;
  contentHtml?: string | null;
}

export interface ProjectTranslations {
  en?: ProjectTranslation;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  contentJson?: unknown | null;
  contentHtml?: string | null;
  techStack: string[];
  links: ProjectLink[];
  images: string[];
  translations?: ProjectTranslations;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type UploadFolder = "projects" | "posts";

export interface UploadedImage {
  url: string;
  path: string;
  size: number;
  mimeType: "image/webp";
}

export interface AuthUser {
  user_id: number;
  email: string;
}
