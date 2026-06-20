import { Wifi, WifiOff } from "lucide-react";
import type { MarketStatus, StreamHealth } from "@bharat-terminal/shared";
import { cn } from "@/lib/cn";

export function ConnectionBadge({ connected, status, health }: { connected: boolean; status: MarketStatus; health?: StreamHealth }) {
  const healthy = connected && health?.status !== "degraded" && health?.status !== "disconnected";
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-semibold",
          healthy
            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
            : "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300"
        )}
      >
        {healthy ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
        {healthy ? "STREAM LIVE" : "STREAM OFF"}
      </span>
      <span className="rounded-full border border-slate-300 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:text-slate-300">
        MARKET: {status}
      </span>
      <span className="rounded-full border border-slate-300 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:text-slate-300">
        PROVIDER: {health?.provider ?? "loading"}
      </span>
    </div>
  );
}
