import { apiRequest } from "@/services";
import type { UploadFolder, UploadedImage } from "@/types/api";

export const uploadsService = {
  async uploadImages(files: File[], folder: UploadFolder = "projects") {
    const formData = new FormData();
    formData.append("folder", folder);
    for (const file of files) {
      formData.append("files", file);
    }

    const res = await apiRequest<UploadedImage[]>("/uploads", {
      method: "POST",
      body: formData,
    });
    return res.data;
  },

  async remove(url: string) {
    const res = await apiRequest<{ url: string }>("/uploads", {
      method: "DELETE",
      body: JSON.stringify({ url }),
    });
    return res.data;
  },
};
