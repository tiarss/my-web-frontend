"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { convertImagesToWebp } from "@/helpers/image";
import { uploadsService } from "@/services/uploads";
import type { UploadFolder } from "@/types/api";

export function useUploadImages(folder: UploadFolder = "projects") {
  return useMutation({
    mutationFn: async (files: File[]) => {
      const webpFiles = await convertImagesToWebp(files);
      return uploadsService.uploadImages(webpFiles, folder);
    },
    onError: (err: Error) => {
      toast.error(err.message || "Gagal mengupload gambar");
    },
  });
}

export function useDeleteUploadedImage() {
  return useMutation({
    mutationFn: (url: string) => uploadsService.remove(url),
    onError: (err: Error) => {
      toast.error(err.message || "Gagal menghapus gambar");
    },
  });
}
