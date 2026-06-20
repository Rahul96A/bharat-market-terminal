"use client";

import type { MarketQuote, PortfolioPosition } from "@bharat-terminal/shared";
import { cn } from "@/lib/cn";
import { formatCurrency, formatPct, priceClass } from "@/lib/format";
import { Panel } from "./Panel";

const dummyPositions: PortfolioPosition[] = [
  { id: "p1", exchange: "NSE", symbol: "RELIANCE", name: "Reliance Industries", qty: 12, avgPrice: 2760.0, product: "CNC" },
  { id: "p2", exchange: "NSE", symbol: "TCS", name: "Tata Consultancy Services", qty: 5, avgPrice: 4050.0, product: "CNC" },
  { id: "p3", exchange: "NSE", symbol: "HDFCBANK", name: "HDFC Bank", qty: 30, avgPrice: 1588.5, product: "CNC" },
  { id: "p4", exchange: "NSE", symbol: "TATAMOTORS", name: "Tata Motors", qty: 45, avgPrice: 905.2, product: "MIS" },
  { id: "p5", exchange: "NSE", symbol: "INFY", name: "Infosys", qty: 18, avgPrice: 1528.0, product: "CNC" }
];

function getQuote(map: Map<string, MarketQuote>, position: PortfolioPosition) {
  return map.get(`${position.exchange}:${position.symbol}`);
}

export function PortfolioPanel({ quoteMap }: { quoteMap: Map<string, MarketQuote> }) {
  const rows = dummyPositions.map((position) => {
    const quote = getQuote(quoteMap, position);
    const ltp = quote?.ltp ?? position.avgPrice;
    const invested = position.qty * position.avgPrice;
    const currentValue = position.qty * ltp;
    const pnl = currentValue - invested;
    const pnlPct = invested ? (pnl / invested) * 100 : 0;
    return { position, quote, ltp, invested, currentValue, pnl, pnlPct };
  });

  const invested = rows.reduce((total, row) => total + row.invested, 0);
  const current = rows.reduce((total, row) => total + row.currentValue, 0);
  const pnl = current - invested;
  const pnlPct = invested ? (pnl / invested) * 100 : 0;

  return (
    <Panel title="Dummy Portfolio" className="overflow-hidden">
      <div className="grid grid-cols-3 gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
        <Metric label="Invested" value={formatCurrency(invested)} />
        <Metric label="Current" value={formatCurrency(current)} />
        <Metric label="P&L" value={`${pnl > 0 ? "+" : ""}${formatCurrency(pnl)}`} className={priceClass(pnl)} sub={formatPct(pnlPct)} />
      </div>
      <div className="terminal-scrollbar max-h-[340px] overflow-auto">
        <table className="w-full text-left text-xs tabular-nums">
          <thead className="sticky top-0 bg-slate-100 text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:bg-slate-900">
            <tr>
              <th className="px-3 py-2">Symbol</th>
              <th className="px-3 py-2 text-right">Qty</th>
              <th className="px-3 py-2 text-right">Avg</th>
              <th className="px-3 py-2 text-right">LTP</th>
              <th className="px-3 py-2 text-right">P&L</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.position.id} className="border-b border-slate-100 dark:border-slate-900">
                <td className="px-3 py-2">
                  <p className="font-black">{row.position.symbol}</p>
                  <p className="text-[10px] text-slate-500">{row.position.product} · {row.position.exchange}</p>
                </td>
                <td className="px-3 py-2 text-right">{row.position.qty}</td>
                <td className="px-3 py-2 text-right text-slate-500">{formatCurrency(row.position.avgPrice)}</td>
                <td className={cn("px-3 py-2 text-right font-bold", row.quote?.direction === "up" ? "price-up" : row.quote?.direction === "down" ? "price-down" : "")}>{formatCurrency(row.ltp)}</td>
                <td className={cn("px-3 py-2 text-right font-black", priceClass(row.pnl))}>
                  {row.pnl > 0 ? "+" : ""}{formatCurrency(row.pnl)}
                  <div className="text-[10px]">{formatPct(row.pnlPct)}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-slate-200 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:border-slate-800">
        Demo holdings only. No real money or live orders.
      </p>
    </Panel>
  );
}

function Metric({ label, value, sub, className }: { label: string; value: string; sub?: string; className?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-900/60">
      <p className="text-[10px] uppercase tracking-widest text-slate-500">{label}</p>
      <p className={cn("mt-1 text-sm font-black", className)}>{value}</p>
      {sub ? <p className={cn("text-[10px] font-bold", className)}>{sub}</p> : null}
    </div>
  );
}
