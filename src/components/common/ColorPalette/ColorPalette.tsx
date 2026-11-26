import React, { useState, ChangeEvent } from 'react';
import { Copy, Check, Search } from 'lucide-react';
import { colors, getColorValues } from './colorUtils';

const ColorsWatch: React.FC<{ shade: { value: number; color: string } }> = ({ shade }) => {
  const [copied, setCopied] = useState(false);

  const colorValues = getColorValues(shade.color);
  const copyToClipboard = () => {
    const text = `/* ${shade.color} */\nRGB: ${colorValues.rgb}\nHSL: ${colorValues.hsl}\nHEX: ${colorValues.hex}\nTailwind: ${shade.color}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copyToClipboard}
      aria-label={copied ? `Copied ${shade.color}` : `Copy ${shade.color}`}
      className="group flex min-w-0 flex-col items-center gap-1 rounded text-[11px] text-muted-foreground"
    >
      <span className={`grid h-8 w-full place-items-center rounded border border-black/10 ${shade.color}`}>
        <span className={`rounded bg-card p-0.5 text-foreground ${copied ? '' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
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

    if (color.name.toLowerCase().includes(searchLower)) {
      return true;
    }

    return color.shades.some((shade) => shade.color.toLowerCase().includes(searchLower));
  });

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="w-full py-4 sm:py-6">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="mb-2 docs-page-title">Tailwind Colors</h1>
          <p className="text-sm text-muted-foreground">Tailwind CSS colors in HSL, RGB, and HEX formats.</p>
        </div>
        <div className="relative flex w-full max-w-md items-center">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="size-4 text-muted-foreground" />
          </div>
          <input
            name="search"
            type="search"
            placeholder="Search by color name or Tailwind class..."
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Search colors"
            className="block w-full rounded-md border border-gray-300 bg-background py-2 pl-10 pr-3 text-sm leading-5 text-muted-foreground placeholder:text-xs placeholder-gray-500 focus:border-blue-500 focus:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-200/10"
          />
        </div>
      </div>

      <div className="grid gap-2 text-sm text-foreground">
        {filteredColors.length > 0 ? (
          filteredColors.map((color) => (
            <div
              key={color.name}
              className="flex min-w-0 flex-col gap-2 rounded-lg border border-border bg-card p-2.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <h3 className="mb-0 w-full shrink-0 text-xs font-semibold tracking-wider text-muted-foreground sm:mb-0 sm:w-[5rem]">
                {color.name}
              </h3>
              <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5 sm:grid-cols-11">
                {color.shades.map((shade) => (
                  <ColorsWatch key={shade.value} shade={shade} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="py-10 text-center text-muted-foreground">
            No colors found matching &quot;{searchTerm}&quot;
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorPalette;
