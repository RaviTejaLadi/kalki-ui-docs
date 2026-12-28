import { useId, useMemo, useState } from 'react';
import { ArrowRight, Check, Cpu, Gauge, Users } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

const SEAT_MIN = 1;
const SEAT_MAX = 100;
const API_TIERS = [100_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000];

function formatCompact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  return `${Math.round(n / 1000)}k`;
}

export default function PricingUsageSlider() {
  const [seats, setSeats] = useState(12);
  const [apiIndex, setApiIndex] = useState(2);
  const [annual, setAnnual] = useState(true);
  const [locked, setLocked] = useState(false);

  const seatInputId = useId();
  const apiInputId = useId();

  const apiVolume = API_TIERS[apiIndex];

  const estimate = useMemo(() => {
    const basePlatform = 29;
    const seatRate = seats > 50 ? 9 : seats > 15 ? 12 : 15;
    const seatCost = seats * seatRate;
    const apiOverages = Math.max(0, apiVolume - 100_000);
    const apiCost = Math.round((apiOverages / 100_000) * 4);
    const monthlyTotal = basePlatform + seatCost + apiCost;
    const discountedTotal = annual ? Math.round(monthlyTotal * 0.82) : monthlyTotal;
    const recommended =
      seats > 40 || apiVolume >= 5_000_000 ? 'Enterprise' : seats > 10 || apiVolume >= 1_000_000 ? 'Growth' : 'Starter';

    return { basePlatform, seatRate, seatCost, apiCost, monthlyTotal, discountedTotal, recommended };
  }, [seats, apiVolume, annual]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Card className="overflow-hidden border-border shadow-sm">
        <div className="grid lg:grid-cols-12">
          {/* Controls side */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Badge variant="primary" size="sm" pill>
                  Usage estimator
                </Badge>
                <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-foreground">
                  Calculate your monthly spend
                </h2>
              </div>

              <button
                type="button"
                aria-pressed={annual}
                onClick={() => setAnnual((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  annual
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : 'border-border bg-muted text-muted-foreground'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${annual ? 'bg-emerald-500' : 'bg-muted-foreground/50'}`} />
                {annual ? 'Annual discount (18% off)' : 'Monthly list rates'}
              </button>
            </div>

            <div className="mt-8 space-y-8">
              {/* Seats Slider */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={seatInputId} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                    Active team seats
                  </label>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold tabular-nums text-foreground">{seats}</span>
                    <span className="text-xs text-muted-foreground">seats</span>
                  </div>
                </div>
                <input
                  id={seatInputId}
                  type="range"
                  min={SEAT_MIN}
                  max={SEAT_MAX}
                  value={seats}
                  onChange={(e) => {
                    setSeats(Number(e.target.value));
                    setLocked(false);
                  }}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-blue-600"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground">
                  <span>1</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100+</span>
                </div>
              </div>

              {/* API Requests Slider */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={apiInputId} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
                    Monthly API requests
                  </label>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold tabular-nums text-foreground">{formatCompact(apiVolume)}</span>
                    <span className="text-xs text-muted-foreground">req / mo</span>
                  </div>
                </div>
                <input
                  id={apiInputId}
                  type="range"
                  min={0}
                  max={API_TIERS.length - 1}
                  step={1}
                  value={apiIndex}
                  onChange={(e) => {
                    setApiIndex(Number(e.target.value));
                    setLocked(false);
                  }}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-blue-600"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground">
                  {API_TIERS.map((tier) => (
                    <span key={tier}>{formatCompact(tier)}</span>
                  ))}
                </div>
              </div>

              {/* Quick preset buttons */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-5">
                <span className="text-[11px] font-medium text-muted-foreground">Presets:</span>
                {[
                  { label: 'Indie team', s: 4, a: 0 },
                  { label: 'Growing SaaS', s: 18, a: 2 },
                  { label: 'High throughput', s: 45, a: 4 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setSeats(preset.s);
                      setApiIndex(preset.a);
                      setLocked(false);
                    }}
                    className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary panel */}
          <div className="flex flex-col justify-between border-t border-border bg-muted/40 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Gauge className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Estimated total
                </span>
                <Badge variant="primary" size="sm" pill>
                  {estimate.recommended} fit
                </Badge>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-[-0.04em] tabular-nums text-foreground">
                  ${estimate.discountedTotal.toLocaleString()}
                </span>
                <span className="text-xs font-medium text-muted-foreground">/ month</span>
              </div>
              {annual && (
                <p className="mt-1 text-[11px] font-medium text-success tabular-nums">
                  Down from ${estimate.monthlyTotal.toLocaleString()}/mo · saving $
                  {((estimate.monthlyTotal - estimate.discountedTotal) * 12).toLocaleString()}/yr
                </p>
              )}

              <div className="mt-6 space-y-2.5 rounded-xl border border-border/80 bg-card p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform base fee</span>
                  <span className="font-medium tabular-nums text-foreground">${estimate.basePlatform}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {seats} seats × ${estimate.seatRate}
                  </span>
                  <span className="font-medium tabular-nums text-foreground">${estimate.seatCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">API traffic ({formatCompact(apiVolume)})</span>
                  <span className="font-medium tabular-nums text-foreground">${estimate.apiCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-border/70 pt-2.5 font-semibold">
                  <span className="text-foreground">Billed {annual ? 'annually' : 'monthly'}</span>
                  <span className="tabular-nums text-foreground">${estimate.discountedTotal.toLocaleString()}/mo</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Button
                type="button"
                variant={locked ? 'success' : 'primary'}
                size="md"
                block
                onClick={() => setLocked(true)}
              >
                {locked ? (
                  <>
                    <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    Estimate saved to workspace
                  </>
                ) : (
                  <>
                    Lock in this quote
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">
                No overage surprises — alerts fire automatically at 80% usage.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
