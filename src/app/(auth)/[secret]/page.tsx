import { notFound } from "next/navigation";
import { SecretLoginView } from "@/views/secret-login";

interface SecretLoginPageProps {
  params: Promise<{ secret: string }>;
}

export default async function SecretLoginPage({ params }: SecretLoginPageProps) {
  const { secret } = await params;
  const expectedPath =
    process.env.NEXT_PUBLIC_SECRET_LOGIN_PATH ?? "studio-tiar";

  if (secret !== expectedPath) {
    notFound();
  }

  return <SecretLoginView />;
}
