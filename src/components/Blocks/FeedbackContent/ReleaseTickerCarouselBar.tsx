import { Badge, CopyButton, TextCarousel } from 'kalki-ui';

export default function ReleaseTickerCarouselBar() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
      <Badge variant="primary" pill size="sm" className="shrink-0 self-start sm:self-center">v3.3.0</Badge>
      <div className="min-w-0 flex-1">
        <TextCarousel interval={4000} size="xs">
          <span className="text-xs font-medium">200 production-ready UI blocks now live</span>
          <span className="text-xs font-medium">Basic, Medium &amp; Advanced docs on every component</span>
          <span className="text-xs font-medium">6 ecosystem companion sub-packages linked</span>
        </TextCarousel>
      </div>
      <CopyButton value="npm i kalki-ui@3.3.0" label="Install" copiedLabel="Copied!" />
    </div>
  );
}
