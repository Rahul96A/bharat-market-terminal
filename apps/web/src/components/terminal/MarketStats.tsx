import type { MarketQuote } from "@bharat-terminal/shared";
import { formatCompact, formatCurrency, formatPct, priceClass } from "@/lib/format";
import { Panel } from "./Panel";

export function MarketStats({ quotes }: { quotes: MarketQuote[] }) {
  const advances = quotes.filter((quote) => quote.change > 0).length;
  const declines = quotes.filter((quote) => quote.change < 0).length;
  const unchanged = Math.max(0, quotes.length - advances - declines);
  const turnover = quotes.reduce((total, quote) => total + quote.valueTraded, 0);
  const topGainer = [...quotes].sort((a, b) => b.changePct - a.changePct)[0];
  const topLoser = [...quotes].sort((a, b) => a.changePct - b.changePct)[0];

  return (
    <Panel title="Session Summary">
      <div className="grid grid-cols-2 gap-2 p-3">
        <Stat label="Symbols" value={String(quotes.length)} />
        <Stat label="Turnover" value={formatCompact(turnover)} />
        <Stat label="Advances" value={String(advances)} valueClass="price-up" />
        <Stat label="Declines" value={String(declines)} valueClass="price-down" />
        <Stat label="Unchanged" value={String(unchanged)} />
        <Stat label="A/D Ratio" value={declines ? (advances / declines).toFixed(2) : advances.toFixed(2)} />
      </div>
      <div className="border-t border-slate-200 p-3 text-xs dark:border-slate-800">
        <div className="mb-2 flex justify-between">
          <span className="text-slate-500">Top Gainer</span>
          <span className="font-black">{topGainer?.symbol ?? "--"}</span>
        </div>
        {topGainer && (
          <div className="mb-3 flex justify-between">
            <span>{formatCurrency(topGainer.ltp)}</span>
            <span className={priceClass(topGainer.changePct)}>{formatPct(topGainer.changePct)}</span>
          </div>
        )}
        <div className="mb-2 flex justify-between">
          <span className="text-slate-500">Top Loser</span>
          <span className="font-black">{topLoser?.symbol ?? "--"}</span>
        </div>
        {topLoser && (
          <div className="flex justify-between">
            <span>{formatCurrency(topLoser.ltp)}</span>
            <span className={priceClass(topLoser.changePct)}>{formatPct(topLoser.changePct)}</span>
          </div>
        )}
      </div>
    </Panel>
  );
}

function Stat({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-900/60">
      <p className="text-[10px] uppercase tracking-widest text-slate-500">{label}</p>
      <p className={`mt-1 text-sm font-black ${valueClass ?? ""}`}>{value}</p>
    </div>
  );
}
