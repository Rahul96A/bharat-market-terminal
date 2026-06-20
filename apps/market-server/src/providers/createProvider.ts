import { GenericWebSocketProvider } from "./genericWebSocketProvider.js";
import { MockMarketDataProvider } from "./mockMarketDataProvider.js";
import type { MarketDataProvider } from "./types.js";

export function createProvider(): MarketDataProvider {
  const provider = process.env.MARKET_DATA_PROVIDER ?? "mock";

  if (provider === "generic_ws") {
    const url = process.env.GENERIC_FEED_WS_URL;
    if (!url) {
      throw new Error("GENERIC_FEED_WS_URL is required when MARKET_DATA_PROVIDER=generic_ws");
    }
    return new GenericWebSocketProvider({
      url,
      authToken: process.env.GENERIC_FEED_AUTH_TOKEN,
      symbols: (process.env.GENERIC_FEED_SYMBOLS ?? "").split(",").map((symbol) => symbol.trim()).filter(Boolean)
    });
  }

  return new MockMarketDataProvider(Number(process.env.MOCK_TICK_INTERVAL_MS ?? 800));
}
