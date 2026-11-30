import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SecretLoginView } from "@/views/secret-login";

interface SecretLoginPageProps {
  params: Promise<{ locale: string; secret: string }>;
}

export default async function SecretLoginPage({ params }: SecretLoginPageProps) {
  const { locale, secret } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  setRequestLocale(activeLocale);

  const expectedPath =
    process.env.NEXT_PUBLIC_SECRET_LOGIN_PATH ?? "studio-tiar";

  if (secret !== expectedPath) {
    notFound();
  }

  return <SecretLoginView />;
}
