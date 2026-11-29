export const MAX_WEBP_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_UPLOAD_IMAGES = 10;
export const DEFAULT_MAX_IMAGE_WIDTH = 1920;
export const DEFAULT_WEBP_QUALITY = 0.82;

const FAST_PATH_WEBP_SIZE_BYTES = 500 * 1024;
const FALLBACK_WEBP_QUALITY = 0.65;

export interface WebpConvertOptions {
  maxWidth?: number;
  quality?: number;
}

function stripExtension(filename: string): string {
  const dotIdx = filename.lastIndexOf(".");
  if (dotIdx <= 0) return filename || "image";
  return filename.slice(0, dotIdx);
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  const objectUrl = URL.createObjectURL(file);

  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error(`Gagal memuat gambar "${file.name}"`));
    img.src = objectUrl;
  }).finally(() => {
    URL.revokeObjectURL(objectUrl);
  });
}

function canvasToWebpBlob(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== "image/webp") {
          reject(
            new Error("Browser gagal mengonversi gambar ke format WebP")
          );
          return;
        }
        resolve(blob);
      },
      "image/webp",
      quality
    );
  });
}

/** Resize proportionally (without upscaling) and convert a browser image File to WebP. */
export async function convertImageToWebp(
  file: File,
  options: WebpConvertOptions = {}
): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("File harus berupa gambar (JPG, PNG, WebP)");
  }

  const maxWidth = options.maxWidth ?? DEFAULT_MAX_IMAGE_WIDTH;
  const quality = options.quality ?? DEFAULT_WEBP_QUALITY;

  const img = await loadImageElement(file);
  const { naturalWidth, naturalHeight } = img;

  if (naturalWidth === 0 || naturalHeight === 0) {
    throw new Error(`Dimensi gambar "${file.name}" tidak valid`);
  }

  if (
    file.type === "image/webp" &&
    naturalWidth <= maxWidth &&
    file.size <= FAST_PATH_WEBP_SIZE_BYTES
  ) {
    return file;
  }

  const scale = naturalWidth > maxWidth ? maxWidth / naturalWidth : 1;
  const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context tidak tersedia di browser");
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  let blob = await canvasToWebpBlob(canvas, quality);
  if (blob.size > MAX_WEBP_SIZE_BYTES) {
    blob = await canvasToWebpBlob(canvas, FALLBACK_WEBP_QUALITY);
  }

  if (blob.size > MAX_WEBP_SIZE_BYTES) {
    throw new Error("Ukuran gambar setelah kompresi masih melebihi 5MB");
  }

  return new File([blob], `${stripExtension(file.name)}.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  });
}

/** Convert multiple images sequentially to avoid browser memory spikes on large files. */
export async function convertImagesToWebp(
  files: File[],
  options: WebpConvertOptions = {}
): Promise<File[]> {
  const converted: File[] = [];
  for (const file of files) {
    converted.push(await convertImageToWebp(file, options));
  }
  return converted;
}
