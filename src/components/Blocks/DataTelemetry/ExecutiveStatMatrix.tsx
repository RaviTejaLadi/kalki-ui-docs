import { RollingNumber, SimpleGrid, Stat } from 'kalki-ui';

export default function ExecutiveStatMatrix() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        <Stat><Stat.Label>MRR</Stat.Label><Stat.Value><RollingNumber value={84290} format={(v) => `$${Math.round(v).toLocaleString()}`} /></Stat.Value><Stat.Delta trend="up">+18.4%</Stat.Delta></Stat>
        <Stat><Stat.Label>Active Teams</Stat.Label><Stat.Value><RollingNumber value={1428} /></Stat.Value><Stat.Delta trend="up">+9.1%</Stat.Delta></Stat>
        <Stat><Stat.Label>Churn</Stat.Label><Stat.Value><RollingNumber value={1.4} decimals={1} format={(v) => `${v.toFixed(1)}%`} /></Stat.Value><Stat.Delta trend="down">-0.3%</Stat.Delta></Stat>
      </SimpleGrid>
    </div>
  );
}
