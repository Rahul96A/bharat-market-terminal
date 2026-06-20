"use client";

import { useMarketStream } from "@/hooks/useMarketStream";
import { AlertsPanel } from "./AlertsPanel";
import { IndicesRibbon } from "./IndicesRibbon";
import { MarketStats } from "./MarketStats";
import { MarketWatchGrid } from "./MarketWatchGrid";
import { OrderTicket } from "./OrderTicket";
import { PortfolioPanel } from "./PortfolioPanel";
import { TerminalHeader } from "./TerminalHeader";

export function MarketTerminal() {
  const { quotes, indices, quoteMap, status, health, connected, serverTime, sendPaperOrder, paperOrders } = useMarketStream();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.10),transparent_26rem),rgb(var(--terminal-bg))]">
      <TerminalHeader connected={connected} status={status} health={health} serverTime={serverTime} />
      <div className="mx-auto max-w-[1800px] space-y-4 p-4">
        <IndicesRibbon indices={indices} />
        <div className="grid gap-4 xl:grid-cols-[1fr_390px]">
          <MarketWatchGrid quotes={quotes} />
          <div className="space-y-4">
            <MarketStats quotes={quotes} />
            <PortfolioPanel quoteMap={quoteMap} />
            <OrderTicket quotes={quotes} sendPaperOrder={sendPaperOrder} paperOrders={paperOrders} />
            <AlertsPanel quotes={quotes} />
          </div>
        </div>
      </div>
    </main>
  );
}
