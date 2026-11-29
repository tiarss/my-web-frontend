import { notFound } from "next/navigation";
import { CmsPostEditorView } from "@/views/cms/post-editor";

interface CmsEditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function CmsEditPostPage({ params }: CmsEditPostPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId) || numericId <= 0) {
    notFound();
  }

  return <CmsPostEditorView mode="edit" postId={numericId} />;
}
