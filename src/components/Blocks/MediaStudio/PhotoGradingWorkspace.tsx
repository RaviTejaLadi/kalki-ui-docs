import { Badge, Divider, ImageEditor } from 'kalki-ui';

export default function PhotoGradingWorkspace() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Color Grading Studio</h3>
          <p className="text-xs text-muted-foreground">Adjust exposure, contrast, blur, rotation, and export directly to PNG.</p>
        </div>
        <Badge variant="primary" pill size="sm">Canvas 2D</Badge>
      </div>
      <Divider />
      <ImageEditor src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" exportFileName="graded-photo.png" />
    </div>
  );
}
