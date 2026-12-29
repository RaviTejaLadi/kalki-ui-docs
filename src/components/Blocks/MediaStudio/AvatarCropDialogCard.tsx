import { useState } from 'react';
import { Badge, ImageCropper } from 'kalki-ui';

export default function AvatarCropDialogCard() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Crop Profile Photo</h3>
          <p className="text-xs text-muted-foreground">Locked to 1:1 aspect ratio for crisp avatar rendering.</p>
        </div>
        {saved ? <Badge variant="success" pill size="sm">Saved</Badge> : <Badge variant="outline" pill size="sm">1:1</Badge>}
      </div>
      <ImageCropper src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80" defaultAspectRatio="1:1" onCrop={() => setSaved(true)} />
    </div>
  );
}
