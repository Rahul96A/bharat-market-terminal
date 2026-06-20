import type { MarketIndex, MarketQuote, StreamHealth } from "@bharat-terminal/shared";

export type QuoteListener = (quotes: MarketQuote[]) => void;
export type IndexListener = (indices: MarketIndex[]) => void;
export type HealthListener = (health: StreamHealth) => void;

export interface MarketDataProvider {
  readonly name: string;
  start(): Promise<void> | void;
  stop(): Promise<void> | void;
  getSnapshot(): { quotes: MarketQuote[]; indices: MarketIndex[] };
  getHealth(): StreamHealth;
  onQuotes(listener: QuoteListener): () => void;
  onIndices(listener: IndexListener): () => void;
  onHealth(listener: HealthListener): () => void;
}
