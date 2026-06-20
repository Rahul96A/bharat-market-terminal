# Bharat Market Terminal

An original trading-terminal style platform for Indian equities, indices, and dummy portfolio tracking. It is built with **Next.js + React + TypeScript** and a separate **Socket.IO market-data gateway**.

[![Node.js](https://img.shields.io/badge/node-%3E%3D20.11-brightgreen)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

This starter is designed to look and behave like a broker terminal without copying any broker's proprietary product, brand, UI, or exchange data feed. It runs immediately using a simulated live feed and can later connect to a licensed NSE/BSE data feed.

## What is included

- Dark and light terminal theme
- Live quote grid with green/red price movement flashes
- Index ribbon for NIFTY, BANKNIFTY, SENSEX, sector indices, and more
- Stock name, exchange, LTP, change, change %, OHLC, volume, value traded, bid, ask, and timestamp
- Dummy portfolio with real-time mark-to-market P&L
- Paper order ticket for mock buy/sell orders
- Market alerts panel
- Watchlist/search experience
- Socket.IO streaming backend
- Mock provider for development
- Generic WebSocket market-data adapter placeholder for licensed vendors
- Documentation for NSE/BSE data licensing, production hardening, and adapter integration

## Important legal/data note

NSE/BSE real-time data usually requires a subscription/license from the exchange, its data company, or an authorised data vendor. This project does **not** scrape NSE/BSE websites and does **not** include an unofficial bypass. For production, plug in your authorised feed credentials inside the provider layer.

See:

- `docs/MARKET_DATA_AND_LEGAL.md`
- `docs/VENDOR_ADAPTER_GUIDE.md`
- `docs/PRODUCTION_CHECKLIST.md`

## Quick start

```bash
git clone https://github.com/Rahul96A/bharat-market-terminal.git
cd bharat-market-terminal
cp .env.example .env
npm install
npm run dev
```

**Requirements:** Node.js 20.11+ and npm 10+

This starts both services concurrently:

- Web UI at `http://localhost:3000`
- Market server at `http://localhost:4100`

Open:

```txt
http://localhost:3000
```

Market server:

```txt
http://localhost:4100/health
http://localhost:4100/api/symbols
http://localhost:4100/api/snapshot
```

## Using Docker

```bash
cp .env.example .env
docker compose up --build
```

## Switch from mock to licensed real-time feed

1. Get written permission/subscription from NSE/BSE, NSE Data & Analytics, BSE Data Services, or an authorised market-data vendor.
2. Ask the vendor for WebSocket/REST documentation, symbol master, authentication, entitlement rules, and redistribution/display terms.
3. Set environment variables:

```bash
MARKET_DATA_PROVIDER=generic_ws
GENERIC_FEED_WS_URL=wss://your-licensed-feed-url
GENERIC_FEED_AUTH_TOKEN=your_token
GENERIC_FEED_SYMBOLS=NSE:RELIANCE,NSE:TCS,NSE:NIFTY50,BSE:SENSEX
```

4. Edit `apps/market-server/src/providers/genericWebSocketProvider.ts` and map your vendor's payload into the normalized `MarketQuote` shape.

## Project structure

```txt
bharat_market_terminal/
  apps/
    web/                 Next.js + React UI
    market-server/       Express + Socket.IO real-time data gateway
  packages/
    shared/              Shared TypeScript market-data types
  docs/
    MARKET_DATA_AND_LEGAL.md
    VENDOR_ADAPTER_GUIDE.md
    PRODUCTION_CHECKLIST.md
```

## Production roadmap

Before selling this as a commercial product, complete:

- Licensed live data contract and redistribution approval
- Vendor adapter with retries, heartbeats, reconnects, symbol entitlements, and audit logs
- User accounts, subscription plans, and customer data isolation
- Broker order API integration only after regulatory/legal review
- Rate limiting and DDoS protection
- WebSocket horizontal scaling with Redis adapter
- Market-data caching and replay strategy
- Disaster recovery and monitoring
- Security audit and penetration testing

## Naming

Use your own brand. Do not market it as a clone of any broker terminal or exchange product.
