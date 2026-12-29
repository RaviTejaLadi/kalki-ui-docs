import { Badge, ColorSwatch, FloatingWindow } from 'kalki-ui';

export default function DraggableInspectorCanvas() {
  return (
    <div className="relative mx-auto h-52 w-full max-w-xl overflow-hidden rounded-2xl border border-dashed border-border bg-muted/25">
      <FloatingWindow fixed={false} width={240} title="Layer Properties" initialPosition={{ x: 24, y: 20 }}>
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between"><span className="text-muted-foreground">Fill</span><ColorSwatch color="#007aff" size="sm" /></div>
          <div className="flex items-center justify-between"><span className="text-muted-foreground">Blend</span><Badge variant="outline" size="sm">Normal</Badge></div>
        </div>
      </FloatingWindow>
    </div>
  );
}
