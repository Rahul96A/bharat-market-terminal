"use client";

import { Send } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import type { Exchange, MarketQuote, PaperOrder } from "@bharat-terminal/shared";
import { formatCurrency } from "@/lib/format";
import { Panel } from "./Panel";

export function OrderTicket({ quotes, sendPaperOrder, paperOrders }: { quotes: MarketQuote[]; sendPaperOrder: (order: Omit<PaperOrder, "id" | "status" | "createdAt">) => void; paperOrders: PaperOrder[] }) {
  const [exchange, setExchange] = useState<Exchange>("NSE");
  const [symbol, setSymbol] = useState("RELIANCE");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [orderType, setOrderType] = useState<"MARKET" | "LIMIT">("MARKET");
  const [product, setProduct] = useState<"CNC" | "MIS" | "NRML">("CNC");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(0);

  const selectedQuote = useMemo(() => quotes.find((quote) => quote.exchange === exchange && quote.symbol === symbol), [quotes, exchange, symbol]);
  const exchangeSymbols = useMemo(() => quotes.filter((quote) => quote.exchange === exchange).slice(0, 80), [quotes, exchange]);

  function placeOrder() {
    sendPaperOrder({
      exchange,
      symbol,
      side,
      orderType,
      product,
      qty: Math.max(1, Number(qty)),
      price: orderType === "LIMIT" ? Number(price || selectedQuote?.ltp || 0) : undefined
    });
  }

  return (
    <Panel title="Paper Order Ticket">
      <div className="space-y-3 p-3">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Exchange">
            <select value={exchange} onChange={(event) => setExchange(event.target.value as Exchange)} className="input">
              <option value="NSE">NSE</option>
              <option value="BSE">BSE</option>
            </select>
          </Field>
          <Field label="Symbol">
            <select value={symbol} onChange={(event) => setSymbol(event.target.value)} className="input">
              {exchangeSymbols.map((quote) => (
                <option key={`${quote.exchange}:${quote.symbol}`} value={quote.symbol}>{quote.symbol}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex justify-between">
            <span className="text-slate-500">LTP</span>
            <span className="font-black">{selectedQuote ? formatCurrency(selectedQuote.ltp) : "--"}</span>
          </div>
          <div className="mt-1 flex justify-between">
            <span className="text-slate-500">Bid / Ask</span>
            <span className="font-bold">{selectedQuote ? `${formatCurrency(selectedQuote.bid)} / ${formatCurrency(selectedQuote.ask)}` : "--"}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setSide("BUY")} className={side === "BUY" ? "btn-buy-active" : "btn-muted"}>BUY</button>
          <button onClick={() => setSide("SELL")} className={side === "SELL" ? "btn-sell-active" : "btn-muted"}>SELL</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Field label="Type">
            <select value={orderType} onChange={(event) => setOrderType(event.target.value as "MARKET" | "LIMIT")} className="input">
              <option value="MARKET">MARKET</option>
              <option value="LIMIT">LIMIT</option>
            </select>
          </Field>
          <Field label="Product">
            <select value={product} onChange={(event) => setProduct(event.target.value as "CNC" | "MIS" | "NRML")} className="input">
              <option value="CNC">CNC</option>
              <option value="MIS">MIS</option>
              <option value="NRML">NRML</option>
            </select>
          </Field>
          <Field label="Qty">
            <input value={qty} onChange={(event) => setQty(Number(event.target.value))} min={1} type="number" className="input" />
          </Field>
        </div>
        {orderType === "LIMIT" && (
          <Field label="Limit Price">
            <input value={price} onChange={(event) => setPrice(Number(event.target.value))} min={0} type="number" className="input" />
          </Field>
        )}
        <button onClick={placeOrder} className={side === "BUY" ? "btn-buy-active w-full" : "btn-sell-active w-full"}>
          <Send className="h-4 w-4" /> Place Paper {side}
        </button>
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[10px] uppercase tracking-[0.12em] text-amber-700 dark:text-amber-300">
          Paper order only. No exchange/broker order is fired from this starter.
        </div>
      </div>
      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Recent Paper Orders</h3>
        <div className="space-y-2">
          {paperOrders.slice(0, 5).map((order) => (
            <div key={order.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-2 text-xs dark:bg-slate-900/70">
              <span><b className={order.side === "BUY" ? "text-emerald-500" : "text-red-500"}>{order.side}</b> {order.qty} {order.symbol}</span>
              <span className="text-slate-500">{order.status}</span>
            </div>
          ))}
          {!paperOrders.length && <p className="text-xs text-slate-500">No paper orders yet.</p>}
        </div>
      </div>
    </Panel>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">{label}</span>
      {children}
    </label>
  );
}
