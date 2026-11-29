export function countWords(htmlOrText?: string | null): number {
  if (!htmlOrText) return 0;
  const plain = htmlOrText
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plain) return 0;
  return plain.split(" ").length;
}

export function estimateReadingTime(htmlOrText?: string | null): string {
  const words = countWords(htmlOrText);
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} mnt baca`;
}
