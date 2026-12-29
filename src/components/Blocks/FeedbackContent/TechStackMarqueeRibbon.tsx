import { Badge, Marquee } from 'kalki-ui';

export default function TechStackMarqueeRibbon() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-3 rounded-2xl border border-border bg-card py-5">
      <Marquee direction="left" duration={22} pauseOnHover fadeEdges>
        {['React 19', 'TypeScript', 'Tailwind v4', 'Scoped CSS', 'Compound API'].map((t) => <Badge key={t} variant="outline" pill size="sm">{t}</Badge>)}
      </Marquee>
      <Marquee direction="right" duration={26} pauseOnHover fadeEdges>
        {['Hooks', 'Toast', 'Image Viewer', 'Icons', 'UI Essentials', 'Creative Text'].map((t) => <Badge key={t} variant="primary" pill size="sm">{t}</Badge>)}
      </Marquee>
    </div>
  );
}
