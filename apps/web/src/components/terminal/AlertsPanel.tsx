import { BellRing, TrendingDown, TrendingUp } from "lucide-react";
import type { MarketQuote } from "@bharat-terminal/shared";
import { cn } from "@/lib/cn";
import { formatCompact, formatPct, priceClass } from "@/lib/format";
import { Panel } from "./Panel";

export function AlertsPanel({ quotes }: { quotes: MarketQuote[] }) {
  const movers = [...quotes]
    .filter((quote) => Math.abs(quote.changePct) >= 0.3)
    .sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct))
    .slice(0, 8);

  const highVolume = [...quotes]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 5);

  return (
    <Panel title="Alerts & Scanners">
      <div className="space-y-3 p-3">
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            <BellRing className="h-3.5 w-3.5" /> Price Movers
          </h3>
          <div className="space-y-2">
            {movers.map((quote) => (
              <div key={`${quote.exchange}:${quote.symbol}`} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
                <span className="font-black">{quote.symbol}</span>
                <span className={cn("flex items-center gap-1 font-bold", priceClass(quote.changePct))}>
                  {quote.changePct >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {formatPct(quote.changePct)}
                </span>
              </div>
            ))}
            {!movers.length && <p className="text-xs text-slate-500">No active price alerts.</p>}
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Top Volume</h3>
          <div className="space-y-2">
            {highVolume.map((quote) => (
              <div key={`${quote.exchange}:${quote.symbol}:volume`} className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-2 text-xs dark:bg-slate-900/70">
                <span className="font-black">{quote.symbol}</span>
                <span className="font-bold text-slate-500">{formatCompact(quote.volume)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
