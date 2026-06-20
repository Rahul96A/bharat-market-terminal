import type { MarketIndex } from "@bharat-terminal/shared";
import { directionBackground, formatCurrency, formatPct, priceClass } from "@/lib/format";
import { cn } from "@/lib/cn";

export function IndicesRibbon({ indices }: { indices: MarketIndex[] }) {
  if (!indices.length) {
    return (
      <div className="rounded-xl border border-slate-300 bg-white p-4 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        Waiting for index stream...
      </div>
    );
  }

  return (
    <div className="terminal-scrollbar flex gap-3 overflow-x-auto pb-1">
      {indices.map((index) => (
        <div
          key={`${index.exchange}:${index.symbol}`}
          className={cn(
            "min-w-[210px] rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-950",
            directionBackground(index.direction)
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">{index.exchange}</p>
              <h3 className="mt-1 text-sm font-black uppercase">{index.name}</h3>
            </div>
            <span className={cn("text-xs font-bold", priceClass(index.change))}>{formatPct(index.changePct)}</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <p className="text-xl font-black tabular-nums">{formatCurrency(index.ltp)}</p>
            <p className={cn("text-sm font-bold tabular-nums", priceClass(index.change))}>{index.change > 0 ? "+" : ""}{formatCurrency(index.change)}</p>
          </div>
          <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
            <span>H {formatCurrency(index.high)}</span>
            <span>L {formatCurrency(index.low)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
