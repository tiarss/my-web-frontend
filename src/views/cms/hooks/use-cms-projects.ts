"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  projectsService,
  type CreateProjectPayload,
  type UpdateProjectPayload,
} from "@/services/projects";

export function useCmsProjects() {
  return useQuery({
    queryKey: ["cms", "projects"],
    queryFn: () => projectsService.getAdminAll(),
  });
}

export function useCmsProject(id?: number) {
  return useQuery({
    queryKey: ["cms", "projects", "detail", id],
    queryFn: () => projectsService.getAdminById(id!),
    enabled: typeof id === "number" && !Number.isNaN(id),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProjectPayload) =>
      projectsService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cms", "projects"] });
      toast.success("Project berhasil disimpan");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal menyimpan project");
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateProjectPayload;
    }) => projectsService.update(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cms", "projects"] });
      queryClient.invalidateQueries({
        queryKey: ["cms", "projects", "detail", variables.id],
      });
      toast.success("Project berhasil diperbarui");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal memperbarui project");
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => projectsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cms", "projects"] });
      toast.success("Project berhasil dihapus");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal menghapus project");
    },
  });
}
