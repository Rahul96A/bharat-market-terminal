export type Exchange = "NSE" | "BSE";

export type Segment =
  | "EQUITY"
  | "INDEX"
  | "ETF"
  | "FUTURES"
  | "OPTIONS"
  | "CURRENCY"
  | "COMMODITY";

export type MarketStatus = "OPEN" | "PREOPEN" | "CLOSED" | "HOLIDAY" | "UNKNOWN";

export type PriceDirection = "up" | "down" | "flat";

export interface MarketQuote {
  exchange: Exchange;
  symbol: string;
  token?: string;
  name: string;
  segment: Segment;
  sector?: string;
  ltp: number;
  previousLtp?: number;
  prevClose: number;
  open: number;
  high: number;
  low: number;
  close?: number;
  change: number;
  changePct: number;
  volume: number;
  valueTraded: number;
  bid: number;
  ask: number;
  bidQty: number;
  askQty: number;
  lotSize: number;
  tickSize: number;
  lastTradeTime: string;
  direction: PriceDirection;
}

export interface MarketIndex {
  exchange: Exchange;
  symbol: string;
  name: string;
  ltp: number;
  previousLtp?: number;
  prevClose: number;
  change: number;
  changePct: number;
  high: number;
  low: number;
  lastTradeTime: string;
  direction: PriceDirection;
}

export interface PortfolioPosition {
  id: string;
  exchange: Exchange;
  symbol: string;
  name: string;
  qty: number;
  avgPrice: number;
  product: "CNC" | "MIS" | "NRML";
}

export interface PaperOrder {
  id: string;
  exchange: Exchange;
  symbol: string;
  side: "BUY" | "SELL";
  orderType: "MARKET" | "LIMIT";
  product: "CNC" | "MIS" | "NRML";
  qty: number;
  price?: number;
  status: "PENDING" | "FILLED" | "REJECTED" | "CANCELLED";
  createdAt: string;
}

export interface MarketSnapshot {
  status: MarketStatus;
  serverTime: string;
  quotes: MarketQuote[];
  indices: MarketIndex[];
}

export interface StreamHealth {
  provider: string;
  status: "connecting" | "connected" | "degraded" | "disconnected";
  serverTime: string;
  lastTickAt?: string;
  message?: string;
}
