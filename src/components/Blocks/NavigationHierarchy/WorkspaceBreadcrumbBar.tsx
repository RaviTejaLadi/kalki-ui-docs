import { Breadcrumb, BreadcrumbItem, CopyButton } from 'kalki-ui';

export default function WorkspaceBreadcrumbBar() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-3">
      <Breadcrumb>
        <BreadcrumbItem to="/components">Workspace</BreadcrumbItem>
        <BreadcrumbItem to="/components">Design System</BreadcrumbItem>
        <BreadcrumbItem active>Blocks</BreadcrumbItem>
      </Breadcrumb>
      <CopyButton value="/workspace/design-system/blocks" label="Copy path" copiedLabel="Copied!" />
    </div>
  );
}
