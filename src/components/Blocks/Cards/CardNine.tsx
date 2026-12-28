import { useState } from 'react';
import { Badge, Button, Card } from 'kalki-ui';
import { Calendar, Check, Clock, MapPin, Ticket, Users } from 'lucide-react';

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 2, 1];

const CardNine = () => {
  const [rsvped, setRsvped] = useState(false);
  const attendees = rsvped ? 249 : 248;

  return (
    <Card className="relative w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      {/* Top pass details */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-border/80 bg-muted/60 text-center">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
              Oct
            </span>
            <span className="font-mono text-xl font-bold leading-none tabular-nums text-foreground">
              14
            </span>
          </div>
          <Badge variant={rsvped ? 'success' : 'primary'} pill size="sm">
            {rsvped ? 'Confirmed' : 'Open seat'}
          </Badge>
        </div>

        <div className="mt-4 space-y-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Design Systems Track
          </p>
          <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">
            Interfaces Summit 2026
          </h3>
        </div>

        <div className="mt-4 space-y-2 text-xs text-muted-foreground">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Tuesday, October 14, 2026</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>9:30 AM – 5:00 PM PDT</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Pier 27 Pavilion, San Francisco</span>
          </p>
        </div>
      </div>

      {/* Perforated divider */}
      <div className="relative flex items-center" aria-hidden="true">
        <span className="-ml-2.5 h-5 w-5 rounded-full border border-border/85 bg-background" />
        <div className="flex-1 border-t border-dashed border-border" />
        <span className="-mr-2.5 h-5 w-5 rounded-full border border-border/85 bg-background" />
      </div>

      {/* Seat summary + barcode + RSVP */}
      <div className="space-y-4 bg-muted/25 p-5">
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/70 bg-card p-3 text-center">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Hall</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-foreground">B</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Row</p>
            <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-foreground">04</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Seat</p>
            <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-foreground">18</p>
          </div>
        </div>

        {/* Vector barcode pass stub */}
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex h-8 items-stretch gap-1" aria-hidden="true">
            {BARCODE_WIDTHS.map((w, idx) => (
              <span
                key={idx}
                className="rounded-[1px] bg-foreground/80"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            #IS26-4081
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{attendees} attending</span>
          </span>
          <Button
            variant={rsvped ? 'success' : 'primary'}
            size="sm"
            rounded
            aria-pressed={rsvped}
            onClick={() => setRsvped((prev) => !prev)}
          >
            {rsvped ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Going
              </>
            ) : (
              <>
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                RSVP pass
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default CardNine;
