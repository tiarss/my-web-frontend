"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/helpers/cn";
import { MAX_UPLOAD_IMAGES } from "@/helpers/image";
import { useUploadImages } from "@/views/cms/hooks/use-cms-uploads";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface ProjectImagesFieldProps {
  images: string[];
  onChange: (next: string[]) => void;
  onUploadedUrls: (urls: string[]) => void;
  onRemoveUrl: (url: string) => Promise<void> | void;
  onUploadingChange?: (isUploading: boolean) => void;
  maxImages?: number;
}

export function ProjectImagesField({
  images,
  onChange,
  onUploadedUrls,
  onRemoveUrl,
  onUploadingChange,
  maxImages = MAX_UPLOAD_IMAGES,
}: ProjectImagesFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const uploadMutation = useUploadImages("projects");

  const remainingSlots = Math.max(0, maxImages - images.length);
  const isAtLimit = remainingSlots === 0;
  const isUploading = uploadMutation.isPending;

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0 || isUploading) return;

    const selectedFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (selectedFiles.length === 0) {
      toast.error("Pilih file gambar yang valid (JPG, PNG, WebP)");
      return;
    }

    if (isAtLimit) {
      toast.error(`Batas maksimal ${maxImages} gambar sudah tercapai`);
      return;
    }

    if (selectedFiles.length > remainingSlots) {
      toast.error(
        `Maksimal ${maxImages} gambar per project (tersisa ${remainingSlots} slot)`
      );
      return;
    }

    onUploadingChange?.(true);
    try {
      const uploaded = await uploadMutation.mutateAsync(selectedFiles);
      const uploadedUrls = uploaded.map((item) => item.url);
      onUploadedUrls(uploadedUrls);
      onChange([...images, ...uploadedUrls]);
      toast.success(`${uploadedUrls.length} gambar WebP berhasil diupload`);
    } catch {
      // Error toast is handled by useUploadImages.onError
    } finally {
      onUploadingChange?.(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onChange(next);
  }

  function handleSetCover(index: number) {
    if (index <= 0 || index >= images.length) return;
    const next = [...images];
    const [chosen] = next.splice(index, 1);
    next.unshift(chosen);
    onChange(next);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <Label>Galeri Gambar Project</Label>
          <p className="text-[11px] text-muted-foreground">
            Otomatis dikonversi ke WebP (maks. 5MB/gambar). Gambar pertama
            menjadi cover.
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground shrink-0">
          {images.length}/{maxImages} gambar
        </span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        disabled={isUploading || isAtLimit}
        onChange={(e) => void handleFiles(e.target.files)}
        className="hidden"
      />

      <div
        role="button"
        tabIndex={isUploading || isAtLimit ? -1 : 0}
        onClick={() => {
          if (!isUploading && !isAtLimit) {
            inputRef.current?.click();
          }
        }}
        onKeyDown={(e) => {
          if (
            (e.key === "Enter" || e.key === " ") &&
            !isUploading &&
            !isAtLimit
          ) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isUploading && !isAtLimit) {
            setIsDragging(true);
          }
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition-colors",
          isUploading || isAtLimit
            ? "cursor-not-allowed border-border bg-secondary/40 opacity-60"
            : "cursor-pointer border-border bg-secondary/20 hover:border-primary/60 hover:bg-secondary/40",
          isDragging && "border-primary bg-accent/50"
        )}
      >
        {isUploading ? (
          <>
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <p className="text-xs font-medium text-foreground">
              Mengonversi ke WebP &amp; mengupload gambar...
            </p>
          </>
        ) : (
          <>
            <ImagePlus className="h-6 w-6 text-muted-foreground" />
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-foreground">
                {isAtLimit
                  ? `Maksimal ${maxImages} gambar tercapai`
                  : "Klik atau seret gambar ke sini untuk upload"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                Mendukung JPG, PNG, WebP (maks. {maxImages} gambar)
              </p>
            </div>
          </>
        )}
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          {images.map((url, index) => (
            <div
              key={url}
              className="group relative overflow-hidden rounded-xl border border-border bg-secondary/30"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={url}
                  alt={`Gambar project ${index + 1}`}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              {index === 0 && (
                <Badge
                  variant="accent"
                  className="absolute left-2 top-2 shadow-xs"
                >
                  Cover
                </Badge>
              )}

              <div className="flex items-center justify-between gap-1 border-t border-border bg-card px-2 py-1.5">
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    title="Geser ke kiri"
                    disabled={index === 0 || isUploading}
                    onClick={() => handleMove(index, -1)}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    title="Geser ke kanan"
                    disabled={index === images.length - 1 || isUploading}
                    onClick={() => handleMove(index, 1)}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex items-center gap-1">
                  {index > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-primary"
                      title="Jadikan Cover"
                      disabled={isUploading}
                      onClick={() => handleSetCover(index)}
                    >
                      <Star className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    title="Hapus gambar"
                    disabled={isUploading}
                    onClick={() => void onRemoveUrl(url)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
