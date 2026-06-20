import type { MarketIndex, MarketQuote, PriceDirection, StreamHealth } from "@bharat-terminal/shared";
import { seedIndices, seedQuotes } from "../data/seeds.js";
import type { HealthListener, IndexListener, MarketDataProvider, QuoteListener } from "./types.js";

function cloneQuote(quote: MarketQuote): MarketQuote {
  return { ...quote };
}

function cloneIndex(index: MarketIndex): MarketIndex {
  return { ...index };
}

function roundToTick(value: number, tickSize = 0.05): number {
  return +(Math.round(value / tickSize) * tickSize).toFixed(2);
}

function direction(previous: number, next: number): PriceDirection {
  if (next > previous) return "up";
  if (next < previous) return "down";
  return "flat";
}

function mutatePrice(base: MarketQuote): MarketQuote {
  const previousLtp = base.ltp;
  const volatility = base.ltp > 3000 ? 0.0016 : 0.0024;
  const randomWalk = (Math.random() - 0.5) * volatility;
  const next = Math.max(base.tickSize, roundToTick(base.ltp * (1 + randomWalk), base.tickSize));
  const volumeJump = Math.floor(Math.random() * 6500) + 100;
  const ltp = +next.toFixed(2);
  const change = +(ltp - base.prevClose).toFixed(2);
  const changePct = +((change / base.prevClose) * 100).toFixed(2);
  const high = Math.max(base.high, ltp);
  const low = Math.min(base.low, ltp);

  return {
    ...base,
    previousLtp,
    ltp,
    high: +high.toFixed(2),
    low: +low.toFixed(2),
    change,
    changePct,
    volume: base.volume + volumeJump,
    valueTraded: Math.round((base.volume + volumeJump) * ltp),
    bid: +(ltp - base.tickSize).toFixed(2),
    ask: +(ltp + base.tickSize).toFixed(2),
    bidQty: Math.floor(100 + Math.random() * 3000),
    askQty: Math.floor(100 + Math.random() * 3000),
    lastTradeTime: new Date().toISOString(),
    direction: direction(previousLtp, ltp)
  };
}

function mutateIndex(base: MarketIndex): MarketIndex {
  const previousLtp = base.ltp;
  const randomWalk = (Math.random() - 0.5) * 0.0012;
  const ltp = +(base.ltp * (1 + randomWalk)).toFixed(2);
  const change = +(ltp - base.prevClose).toFixed(2);
  const changePct = +((change / base.prevClose) * 100).toFixed(2);
  return {
    ...base,
    previousLtp,
    ltp,
    change,
    changePct,
    high: Math.max(base.high, ltp),
    low: Math.min(base.low, ltp),
    lastTradeTime: new Date().toISOString(),
    direction: direction(previousLtp, ltp)
  };
}

export class MockMarketDataProvider implements MarketDataProvider {
  readonly name = "mock";
  private quotes = seedQuotes.map(cloneQuote);
  private indices = seedIndices.map(cloneIndex);
  private quoteListeners = new Set<QuoteListener>();
  private indexListeners = new Set<IndexListener>();
  private healthListeners = new Set<HealthListener>();
  private interval?: NodeJS.Timeout;
  private lastTickAt?: string;
  private status: StreamHealth["status"] = "disconnected";

  constructor(private readonly intervalMs = 800) {}

  start(): void {
    this.status = "connected";
    this.emitHealth("Mock feed connected. Replace with licensed NSE/BSE vendor feed for production.");
    this.interval = setInterval(() => this.tick(), this.intervalMs);
  }

  stop(): void {
    if (this.interval) clearInterval(this.interval);
    this.status = "disconnected";
    this.emitHealth("Mock feed stopped.");
  }

  getSnapshot() {
    return {
      quotes: this.quotes.map(cloneQuote),
      indices: this.indices.map(cloneIndex)
    };
  }

  getHealth(): StreamHealth {
    return {
      provider: this.name,
      status: this.status,
      serverTime: new Date().toISOString(),
      lastTickAt: this.lastTickAt,
      message: "Development feed only. Use licensed market-data provider for live trading data."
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

  private tick(): void {
    const quoteCount = Math.max(8, Math.floor(this.quotes.length * 0.45));
    const touched = new Set<number>();
    while (touched.size < quoteCount) touched.add(Math.floor(Math.random() * this.quotes.length));

    const quoteBatch: MarketQuote[] = [];
    for (const index of touched) {
      const updated = mutatePrice(this.quotes[index]);
      this.quotes[index] = updated;
      quoteBatch.push(updated);
    }

    this.indices = this.indices.map(mutateIndex);
    this.lastTickAt = new Date().toISOString();

    this.quoteListeners.forEach((listener) => listener(quoteBatch));
    this.indexListeners.forEach((listener) => listener(this.indices.map(cloneIndex)));
    this.emitHealth();
  }

  private emitHealth(message?: string): void {
    const health = this.getHealth();
    if (message) health.message = message;
    this.healthListeners.forEach((listener) => listener(health));
  }
}
