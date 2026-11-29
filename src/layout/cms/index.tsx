import { CmsGuard } from "./cms-guard";
import { CmsShell } from "./cms-shell";

export function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CmsGuard>
      <CmsShell>{children}</CmsShell>
    </CmsGuard>
  );
}
