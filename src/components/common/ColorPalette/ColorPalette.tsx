import React, { useState, ChangeEvent } from 'react';
import { Copy, Check, Search } from 'lucide-react';
import { colors, getColorValues } from './colorUtils';

const ColorSwatch: React.FC<{ shade: { value: number; color: string } }> = ({ shade }) => {
  const [copied, setCopied] = useState(false);

  const colorValues = getColorValues(shade.color);
  const copyToClipboard = async () => {
    const text = `/* ${shade.color} */\nRGB: ${colorValues.rgb}\nHSL: ${colorValues.hsl}\nHEX: ${colorValues.hex}\nTailwind: ${shade.color}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        copyToClipboard().catch(() => undefined);
      }}
      aria-label={copied ? `Copied ${shade.color}` : `Copy ${shade.color}`}
      className="group flex min-w-0 flex-col items-center gap-1 rounded-md text-[11px] text-muted-foreground tabular-nums"
    >
      <span
        className={`grid h-9 w-full place-items-center rounded-lg border border-black/10 transition-transform duration-150 group-hover:scale-105 dark:border-white/10 ${shade.color}`}
      >
        <span
          className={`rounded-md bg-card/95 p-0.5 text-foreground shadow-sm transition-opacity ${
            copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
          }`}
        >
          {copied ? <Check size={12} className="text-success" /> : <Copy size={12} />}
        </span>
      </span>
      {shade.value}
    </button>
  );
};

const ColorPalette: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredColors = colors.filter((color) => {
    const searchLower = searchTerm.toLowerCase();
    if (color.name.toLowerCase().includes(searchLower)) return true;
    return color.shades.some((shade) => shade.color.toLowerCase().includes(searchLower));
  });

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="w-full py-6 sm:py-8">
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">
            Foundations
          </p>
          <h1 className="docs-page-title">Color palettes</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Click any swatch to copy its HSL, RGB, HEX, and Tailwind class.
          </p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            name="search"
            type="search"
            placeholder="Search color name or class…"
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Search colors"
            className="docs-input pl-9"
          />
        </div>
      </div>

      <div className="grid gap-2.5 text-sm text-foreground">
        {filteredColors.length > 0 ? (
          filteredColors.map((color) => (
            <div
              key={color.name}
              className="flex min-w-0 flex-col gap-2.5 rounded-xl border border-border/85 bg-card p-3 shadow-sm sm:flex-row sm:items-center sm:gap-4"
            >
              <h2 className="w-full shrink-0 text-xs font-semibold uppercase tracking-[0.04em] text-muted-foreground sm:w-20">
                {color.name}
              </h2>
              <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5 sm:grid-cols-11">
                {color.shades.map((shade) => (
                  <ColorSwatch key={shade.value} shade={shade} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground">
            No colors found matching &ldquo;{searchTerm}&rdquo;.
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorPalette;
