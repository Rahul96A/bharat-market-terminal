import "dotenv/config";
import cors from "cors";
import express from "express";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { Server } from "socket.io";
import type { MarketIndex, MarketQuote, MarketStatus, PaperOrder } from "@bharat-terminal/shared";
import { createProvider } from "./providers/createProvider.js";

const port = Number(process.env.PORT ?? 4100);
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";
const app = express();
const httpServer = createServer(app);
const provider = createProvider();

let latestQuotes: MarketQuote[] = [];
let latestIndices: MarketIndex[] = [];
const paperOrders: PaperOrder[] = [];

app.use(cors({ origin: corsOrigin }));
app.use(express.json({ limit: "1mb" }));

const io = new Server(httpServer, {
  cors: {
    origin: corsOrigin,
    methods: ["GET", "POST"]
  },
  transports: ["websocket", "polling"]
});

function getMarketStatus(): MarketStatus {
  // Simple India cash-market approximation. Production should use exchange holiday calendar and special sessions.
  const now = new Date();
  const india = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(now);
  const parts = Object.fromEntries(india.map((part) => [part.type, part.value]));
  const weekday = parts.weekday;
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const minutes = hour * 60 + minute;
  if (weekday === "Sat" || weekday === "Sun") return "CLOSED";
  if (minutes >= 9 * 60 && minutes < 9 * 60 + 15) return "PREOPEN";
  if (minutes >= 9 * 60 + 15 && minutes <= 15 * 60 + 30) return "OPEN";
  return "CLOSED";
}

function snapshot() {
  return {
    status: getMarketStatus(),
    serverTime: new Date().toISOString(),
    quotes: latestQuotes,
    indices: latestIndices
  };
}

provider.onQuotes((quotes) => {
  const byKey = new Map(latestQuotes.map((quote) => [`${quote.exchange}:${quote.symbol}`, quote]));
  for (const quote of quotes) byKey.set(`${quote.exchange}:${quote.symbol}`, quote);
  latestQuotes = [...byKey.values()];
  io.emit("quotes", quotes);
});

provider.onIndices((indices) => {
  const byKey = new Map(latestIndices.map((index) => [`${index.exchange}:${index.symbol}`, index]));
  for (const index of indices) byKey.set(`${index.exchange}:${index.symbol}`, index);
  latestIndices = [...byKey.values()];
  io.emit("indices", indices);
});

provider.onHealth((health) => {
  io.emit("health", health);
});

io.on("connection", (socket) => {
  socket.emit("snapshot", snapshot());
  socket.emit("health", provider.getHealth());

  socket.on("paper-order", (payload: Omit<PaperOrder, "id" | "status" | "createdAt">) => {
    const order: PaperOrder = {
      ...payload,
      id: randomUUID(),
      status: "FILLED",
      createdAt: new Date().toISOString()
    };
    paperOrders.unshift(order);
    io.emit("paper-orders", paperOrders.slice(0, 50));
  });
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, marketStatus: getMarketStatus(), ...provider.getHealth() });
});

app.get("/api/snapshot", (_req, res) => {
  res.json(snapshot());
});

app.get("/api/symbols", (_req, res) => {
  const rows = [...latestIndices, ...latestQuotes].map((item) => ({
    exchange: item.exchange,
    symbol: item.symbol,
    name: item.name,
    segment: "segment" in item ? item.segment : "INDEX"
  }));
  res.json(rows);
});

app.get("/api/orders", (_req, res) => {
  res.json(paperOrders);
});

provider.start();
const initial = provider.getSnapshot();
latestQuotes = initial.quotes;
latestIndices = initial.indices;

httpServer.listen(port, () => {
  console.log(`Market server running on http://localhost:${port}`);
});
