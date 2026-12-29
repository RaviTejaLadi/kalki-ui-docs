import { Blockquote, Persona, Stat } from 'kalki-ui';

export default function CustomerStoryBlockquote() {
  return (
    <div className="mx-auto grid w-full max-w-2xl items-center gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[1.6fr_1fr]">
      <div className="space-y-4">
        <Blockquote variant="default">Kalki UI unified our design language across desktop tools and docs sites in one sprint.</Blockquote>
        <Persona name="Elena Rostova" description="VP Engineering" initials="ER" status="online" size="sm" />
      </div>
      <Stat><Stat.Label>UI Velocity</Stat.Label><Stat.Value>2.4×</Stat.Value><Stat.Delta trend="up">Faster ship</Stat.Delta></Stat>
    </div>
  );
}
