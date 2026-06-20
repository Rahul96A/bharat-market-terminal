# Vendor Adapter Guide

The live feed architecture is intentionally split into two parts:

1. Browser UI: receives normalized quote updates through your own Socket.IO gateway.
2. Market server: connects to the licensed vendor and normalizes raw messages.

This prevents vendor API keys from reaching the browser.

## Normalized quote shape

Every vendor payload should be converted to this shape:

```ts
interface MarketQuote {
  exchange: "NSE" | "BSE";
  symbol: string;
  token?: string;
  name: string;
  segment: "EQUITY" | "INDEX" | "ETF" | "FUTURES" | "OPTIONS" | "CURRENCY" | "COMMODITY";
  ltp: number;
  previousLtp?: number;
  prevClose: number;
  open: number;
  high: number;
  low: number;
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
  direction: "up" | "down" | "flat";
}
```

## Files to edit

- `apps/market-server/src/providers/genericWebSocketProvider.ts`
- `apps/market-server/src/providers/createProvider.ts`

## Environment variables

```bash
MARKET_DATA_PROVIDER=generic_ws
GENERIC_FEED_WS_URL=wss://vendor-feed-url
GENERIC_FEED_AUTH_TOKEN=vendor_token
GENERIC_FEED_SYMBOLS=NSE:RELIANCE,NSE:TCS,BSE:SENSEX
```

## Production considerations

- Use a private server-to-server WebSocket/leased-line/API connection.
- Maintain a symbol master with exchange tokens, trading symbols, ISINs, tick sizes, lot sizes, and segment metadata.
- Build a subscription manager so browser clients only receive symbols they are entitled to view.
- Add heartbeat/reconnect handling.
- Add sequence-number gap detection if the vendor supports it.
- Add market-status and holiday-calendar logic.
- Keep a short in-memory cache for the latest quote snapshot.
- For horizontal scaling, use Redis with the Socket.IO Redis adapter.
- Do not persist raw ticks unless your data license permits it.

## Testing without a real vendor

The default mock provider sends realistic-looking quote updates. Use it to build UI, portfolio, alerts, scanners, and paper trading before paying for a feed.
