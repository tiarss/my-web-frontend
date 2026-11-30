import type { AppLocale } from "@/i18n/routing";

export function formatDate(
  dateString: string,
  locale: AppLocale = "id"
): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDateId(dateString: string): string {
  return formatDate(dateString, "id");
}
