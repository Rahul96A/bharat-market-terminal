"use client";

import { useEffect, useMemo, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { MarketIndex, MarketQuote, MarketSnapshot, PaperOrder, StreamHealth } from "@bharat-terminal/shared";

interface UseMarketStreamState {
  quotes: MarketQuote[];
  indices: MarketIndex[];
  quoteMap: Map<string, MarketQuote>;
  status: MarketSnapshot["status"];
  health?: StreamHealth;
  connected: boolean;
  serverTime?: string;
  sendPaperOrder: (order: Omit<PaperOrder, "id" | "status" | "createdAt">) => void;
  paperOrders: PaperOrder[];
}

function keyOf(item: { exchange: string; symbol: string }) {
  return `${item.exchange}:${item.symbol}`;
}

export function useMarketStream(): UseMarketStreamState {
  const [quotes, setQuotes] = useState<MarketQuote[]>([]);
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [status, setStatus] = useState<MarketSnapshot["status"]>("UNKNOWN");
  const [health, setHealth] = useState<StreamHealth | undefined>();
  const [connected, setConnected] = useState(false);
  const [serverTime, setServerTime] = useState<string | undefined>();
  const [paperOrders, setPaperOrders] = useState<PaperOrder[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_MARKET_WS_URL ?? "http://localhost:4100";
    const client = io(url, { transports: ["websocket", "polling"] });
    setSocket(client);

    client.on("connect", () => setConnected(true));
    client.on("disconnect", () => setConnected(false));

    client.on("snapshot", (snapshot: MarketSnapshot) => {
      setQuotes(snapshot.quotes);
      setIndices(snapshot.indices);
      setStatus(snapshot.status);
      setServerTime(snapshot.serverTime);
    });

    client.on("quotes", (batch: MarketQuote[]) => {
      setQuotes((current) => {
        const map = new Map(current.map((quote) => [keyOf(quote), quote]));
        for (const quote of batch) map.set(keyOf(quote), quote);
        return [...map.values()].sort((a, b) => a.symbol.localeCompare(b.symbol));
      });
    });

    client.on("indices", (batch: MarketIndex[]) => {
      setIndices((current) => {
        const map = new Map(current.map((index) => [keyOf(index), index]));
        for (const index of batch) map.set(keyOf(index), index);
        return [...map.values()].sort((a, b) => a.symbol.localeCompare(b.symbol));
      });
    });

    client.on("health", (incoming: StreamHealth) => {
      setHealth(incoming);
      setServerTime(incoming.serverTime);
    });

    client.on("paper-orders", (orders: PaperOrder[]) => setPaperOrders(orders));

    return () => {
      client.disconnect();
    };
  }, []);

  const quoteMap = useMemo(() => new Map(quotes.map((quote) => [keyOf(quote), quote])), [quotes]);

  function sendPaperOrder(order: Omit<PaperOrder, "id" | "status" | "createdAt">) {
    socket?.emit("paper-order", order);
  }

  return { quotes, indices, quoteMap, status, health, connected, serverTime, sendPaperOrder, paperOrders };
}
