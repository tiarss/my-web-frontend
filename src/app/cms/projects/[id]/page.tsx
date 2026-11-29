import { notFound } from "next/navigation";
import { CmsProjectEditorView } from "@/views/cms/project-editor";

interface CmsEditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function CmsEditProjectPage({
  params,
}: CmsEditProjectPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId) || numericId <= 0) {
    notFound();
  }

  return <CmsProjectEditorView mode="edit" projectId={numericId} />;
}
