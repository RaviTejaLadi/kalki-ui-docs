import { Layers } from 'lucide-react';

export default function Logo() {
  return (
    <span className="docs-wordmark">
      <span className="docs-brand-mark">
        <Layers size={15} strokeWidth={2.25} aria-hidden="true" />
      </span>
      Kalki UI
    </span>
  );
}
