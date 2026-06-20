import WebSocket from "ws";
import type { Exchange, MarketIndex, MarketQuote, PriceDirection, Segment, StreamHealth } from "@bharat-terminal/shared";
import type { HealthListener, IndexListener, MarketDataProvider, QuoteListener } from "./types.js";

interface GenericProviderOptions {
  url: string;
  authToken?: string;
  symbols: string[];
}

function direction(previous: number | undefined, next: number): PriceDirection {
  if (previous === undefined) return "flat";
  if (next > previous) return "up";
  if (next < previous) return "down";
  return "flat";
}

function asExchange(value: unknown): Exchange {
  return value === "BSE" ? "BSE" : "NSE";
}

function asSegment(value: unknown): Segment {
  if (value === "INDEX") return "INDEX";
  if (value === "FUTURES") return "FUTURES";
  if (value === "OPTIONS") return "OPTIONS";
  if (value === "ETF") return "ETF";
  if (value === "CURRENCY") return "CURRENCY";
  if (value === "COMMODITY") return "COMMODITY";
  return "EQUITY";
}

function numberOr(value: unknown, fallback = 0): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * GenericWebSocketProvider is intentionally conservative.
 * Vendors differ in auth, subscribe messages, symbol ids, and field names.
 * After you sign a real data contract, update subscribe() and mapVendorMessage().
 */
export class GenericWebSocketProvider implements MarketDataProvider {
  readonly name = "generic_ws";
  private socket?: WebSocket;
  private quotes = new Map<string, MarketQuote>();
  private indices = new Map<string, MarketIndex>();
  private quoteListeners = new Set<QuoteListener>();
  private indexListeners = new Set<IndexListener>();
  private healthListeners = new Set<HealthListener>();
  private status: StreamHealth["status"] = "disconnected";
  private lastTickAt?: string;
  private reconnectTimer?: NodeJS.Timeout;

  constructor(private readonly options: GenericProviderOptions) {}

  start(): void {
    this.status = "connecting";
    this.emitHealth("Connecting to licensed vendor WebSocket feed.");
    this.socket = new WebSocket(this.options.url, {
      headers: this.options.authToken ? { Authorization: `Bearer ${this.options.authToken}` } : undefined
    });

    this.socket.on("open", () => {
      this.status = "connected";
      this.emitHealth("Vendor feed connected.");
      this.subscribe();
    });

    this.socket.on("message", (raw) => {
      try {
        const payload = JSON.parse(raw.toString());
        const normalized = this.mapVendorMessage(payload);
        if (normalized.quotes.length > 0) {
          for (const quote of normalized.quotes) {
            this.quotes.set(`${quote.exchange}:${quote.symbol}`, quote);
          }
          this.quoteListeners.forEach((listener) => listener(normalized.quotes));
        }
        if (normalized.indices.length > 0) {
          for (const index of normalized.indices) {
            this.indices.set(`${index.exchange}:${index.symbol}`, index);
          }
          this.indexListeners.forEach((listener) => listener(normalized.indices));
        }
        this.lastTickAt = new Date().toISOString();
        this.emitHealth();
      } catch (error) {
        this.status = "degraded";
        this.emitHealth(error instanceof Error ? error.message : "Unable to parse vendor feed message.");
      }
    });

    this.socket.on("close", () => {
      this.status = "disconnected";
      this.emitHealth("Vendor feed disconnected. Reconnecting soon.");
      this.reconnectTimer = setTimeout(() => this.start(), 3000);
    });

    this.socket.on("error", (error) => {
      this.status = "degraded";
      this.emitHealth(error.message);
    });
  }

  stop(): void {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.socket?.close();
    this.status = "disconnected";
    this.emitHealth("Vendor feed stopped.");
  }

  getSnapshot() {
    return {
      quotes: [...this.quotes.values()],
      indices: [...this.indices.values()]
    };
  }

  getHealth(): StreamHealth {
    return {
      provider: this.name,
      status: this.status,
      serverTime: new Date().toISOString(),
      lastTickAt: this.lastTickAt,
      message: "Generic licensed-feed adapter. Update mapper to match your vendor contract."
    };
  }

  onQuotes(listener: QuoteListener): () => void {
    this.quoteListeners.add(listener);
    return () => this.quoteListeners.delete(listener);
  }

  onIndices(listener: IndexListener): () => void {
    this.indexListeners.add(listener);
    return () => this.indexListeners.delete(listener);
  }

  onHealth(listener: HealthListener): () => void {
    this.healthListeners.add(listener);
    return () => this.healthListeners.delete(listener);
  }

  private subscribe(): void {
    // Replace this with your vendor's exact subscribe format.
    // Keep this server-side. Do not expose vendor auth keys in the browser.
    const subscribeMessage = {
      action: "subscribe",
      symbols: this.options.symbols,
      mode: "full"
    };
    this.socket?.send(JSON.stringify(subscribeMessage));
  }

  private mapVendorMessage(payload: Record<string, unknown>): { quotes: MarketQuote[]; indices: MarketIndex[] } {
    // This default mapper accepts a simple payload shape so you can test with your own gateway:
    // { type: "quote", exchange:"NSE", symbol:"RELIANCE", name:"Reliance Industries", ltp: 2890, prevClose: 2875, volume: 1000 }
    // { type: "index", exchange:"BSE", symbol:"SENSEX", name:"BSE SENSEX", ltp: 78650, prevClose: 78390 }
    const type = payload.type;
    const exchange = asExchange(payload.exchange);
    const symbol = String(payload.symbol ?? payload.tradingSymbol ?? payload.token ?? "UNKNOWN");
    const key = `${exchange}:${symbol}`;
    const ltp = numberOr(payload.ltp ?? payload.lastPrice ?? payload.price);
    const prevClose = numberOr(payload.prevClose ?? payload.previousClose ?? payload.close, ltp);
    const previousQuote = this.quotes.get(key);
    const previousIndex = this.indices.get(key);
    const change = +(ltp - prevClose).toFixed(2);
    const changePct = prevClose ? +((change / prevClose) * 100).toFixed(2) : 0;
    const high = numberOr(payload.high, Math.max(ltp, prevClose));
    const low = numberOr(payload.low, Math.min(ltp, prevClose));
    const lastTradeTime = String(payload.lastTradeTime ?? payload.exchangeTime ?? new Date().toISOString());

    if (type === "index" || payload.segment === "INDEX") {
      return {
        quotes: [],
        indices: [
          {
            exchange,
            symbol,
            name: String(payload.name ?? symbol),
            ltp,
            previousLtp: previousIndex?.ltp,
            prevClose,
            change,
            changePct,
            high,
            low,
            lastTradeTime,
            direction: direction(previousIndex?.ltp, ltp)
          }
        ]
      };
    }

    return {
      quotes: [
        {
          exchange,
          symbol,
          token: payload.token ? String(payload.token) : undefined,
          name: String(payload.name ?? payload.companyName ?? symbol),
          segment: asSegment(payload.segment),
          sector: payload.sector ? String(payload.sector) : undefined,
          ltp,
          previousLtp: previousQuote?.ltp,
          prevClose,
          open: numberOr(payload.open, prevClose),
          high,
          low,
          close: numberOr(payload.close, prevClose),
          change,
          changePct,
          volume: numberOr(payload.volume ?? payload.totalTradedVolume),
          valueTraded: numberOr(payload.valueTraded ?? payload.turnover, ltp * numberOr(payload.volume)),
          bid: numberOr(payload.bid ?? payload.bestBid, ltp),
          ask: numberOr(payload.ask ?? payload.bestAsk, ltp),
          bidQty: numberOr(payload.bidQty ?? payload.bestBidQty),
          askQty: numberOr(payload.askQty ?? payload.bestAskQty),
          lotSize: numberOr(payload.lotSize, 1),
          tickSize: numberOr(payload.tickSize, 0.05),
          lastTradeTime,
          direction: direction(previousQuote?.ltp, ltp)
        }
      ],
      indices: []
    };
  }

  private emitHealth(message?: string): void {
    const health = this.getHealth();
    if (message) health.message = message;
    this.healthListeners.forEach((listener) => listener(health));
  }
}
