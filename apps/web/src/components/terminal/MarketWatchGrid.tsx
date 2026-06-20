"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Exchange, MarketQuote } from "@bharat-terminal/shared";
import { cn } from "@/lib/cn";
import { directionBackground, formatCompact, formatCurrency, formatPct, priceClass } from "@/lib/format";
import { Panel } from "./Panel";

const columns = ["Symbol", "Name", "LTP", "Chg", "Chg%", "O", "H", "L", "Vol", "Value", "Bid", "Ask", "Time"];

type SortKey = "symbol" | "ltp" | "changePct" | "volume" | "valueTraded";

export function MarketWatchGrid({ quotes }: { quotes: MarketQuote[] }) {
  const [search, setSearch] = useState("");
  const [exchange, setExchange] = useState<Exchange | "ALL">("ALL");
  const [sort, setSort] = useState<SortKey>("volume");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return quotes
      .filter((quote) => exchange === "ALL" || quote.exchange === exchange)
      .filter((quote) => !query || quote.symbol.toLowerCase().includes(query) || quote.name.toLowerCase().includes(query) || quote.sector?.toLowerCase().includes(query))
      .sort((a, b) => {
        if (sort === "symbol") return a.symbol.localeCompare(b.symbol);
        return Number(b[sort]) - Number(a[sort]);
      });
  }, [quotes, search, exchange, sort]);

  return (
    <Panel
      title="Market Watch"
      className="overflow-hidden"
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search symbol, name, sector"
              className="h-9 w-60 rounded-lg border border-slate-300 bg-slate-50 pl-8 pr-3 text-xs outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <select
            value={exchange}
            onChange={(event) => setExchange(event.target.value as Exchange | "ALL")}
            className="h-9 rounded-lg border border-slate-300 bg-slate-50 px-2 text-xs outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="ALL">ALL</option>
            <option value="NSE">NSE</option>
            <option value="BSE">BSE</option>
          </select>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="h-9 rounded-lg border border-slate-300 bg-slate-50 px-2 text-xs outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="volume">Sort Volume</option>
            <option value="valueTraded">Sort Value</option>
            <option value="changePct">Sort Chg%</option>
            <option value="ltp">Sort LTP</option>
            <option value="symbol">Sort Symbol</option>
          </select>
        </div>
      }
    >
      <div className="terminal-scrollbar max-h-[650px] overflow-auto">
        <table className="min-w-[1200px] w-full border-collapse text-left text-xs tabular-nums">
          <thead className="sticky top-0 z-10 bg-slate-100 text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            <tr>
              {columns.map((column) => (
                <th key={column} className="border-b border-slate-200 px-3 py-2 font-bold dark:border-slate-800">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((quote) => (
              <tr
                key={`${quote.exchange}:${quote.symbol}`}
                className={cn(
                  "border-b border-slate-100 hover:bg-slate-50 dark:border-slate-900 dark:hover:bg-slate-900/70",
                  directionBackground(quote.direction)
                )}
              >
                <td className="whitespace-nowrap px-3 py-2 font-black">
                  <span className="text-[10px] text-slate-500">{quote.exchange}</span> {quote.symbol}
                </td>
                <td className="max-w-[220px] truncate px-3 py-2 text-slate-600 dark:text-slate-300">{quote.name}</td>
                <td className={cn("px-3 py-2 text-right font-black", priceClass(quote.direction === "down" ? -1 : quote.direction === "up" ? 1 : quote.change))}>
                  {formatCurrency(quote.ltp)}
                </td>
                <td className={cn("px-3 py-2 text-right font-bold", priceClass(quote.change))}>{quote.change > 0 ? "+" : ""}{formatCurrency(quote.change)}</td>
                <td className={cn("px-3 py-2 text-right font-bold", priceClass(quote.changePct))}>{formatPct(quote.changePct)}</td>
                <td className="px-3 py-2 text-right text-slate-500">{formatCurrency(quote.open)}</td>
                <td className="px-3 py-2 text-right text-slate-500">{formatCurrency(quote.high)}</td>
                <td className="px-3 py-2 text-right text-slate-500">{formatCurrency(quote.low)}</td>
                <td className="px-3 py-2 text-right">{formatCompact(quote.volume)}</td>
                <td className="px-3 py-2 text-right">{formatCompact(quote.valueTraded)}</td>
                <td className="px-3 py-2 text-right text-emerald-600 dark:text-emerald-300">{formatCurrency(quote.bid)} x {quote.bidQty}</td>
                <td className="px-3 py-2 text-right text-red-600 dark:text-red-300">{formatCurrency(quote.ask)} x {quote.askQty}</td>
                <td className="px-3 py-2 text-right text-slate-500">{new Date(quote.lastTradeTime).toLocaleTimeString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <div className="p-8 text-center text-sm text-slate-500">No symbols found.</div>}
      </div>
    </Panel>
  );
}
