import { CmsLayout } from "@/layout/cms";

export default function CmsGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CmsLayout>{children}</CmsLayout>;
}
