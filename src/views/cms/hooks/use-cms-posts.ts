"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  postsService,
  type CreatePostPayload,
  type UpdatePostPayload,
} from "@/services/posts";

export function useCmsPosts(page = 1, limit = 10) {
  return useQuery({
    queryKey: ["cms", "posts", { page, limit }],
    queryFn: () => postsService.getAdminAll({ page, limit }),
  });
}

export function useCmsPost(id?: number) {
  return useQuery({
    queryKey: ["cms", "posts", "detail", id],
    queryFn: () => postsService.getAdminById(id!),
    enabled: typeof id === "number" && !Number.isNaN(id),
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePostPayload) => postsService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cms", "posts"] });
      toast.success("Tulisan berhasil disimpan");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal menyimpan tulisan");
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdatePostPayload }) =>
      postsService.update(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cms", "posts"] });
      queryClient.invalidateQueries({
        queryKey: ["cms", "posts", "detail", variables.id],
      });
      toast.success("Tulisan berhasil diperbarui");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal memperbarui tulisan");
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => postsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cms", "posts"] });
      toast.success("Tulisan berhasil dihapus");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal menghapus tulisan");
    },
  });
}
