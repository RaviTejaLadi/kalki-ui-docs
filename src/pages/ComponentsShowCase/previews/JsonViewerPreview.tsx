import { JsonViewer } from 'kalki-ui';
export const JsonViewerPreviews = {
  basic: (
    <div className="w-full max-w-[17rem] overflow-x-auto rounded-xl border border-border/80 bg-card px-3 py-2 text-xs shadow-sm">
      <JsonViewer data={{ name: 'Preview', count: 42, active: true }} indentation={2} />
    </div>
  ),
};
