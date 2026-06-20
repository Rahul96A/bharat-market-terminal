"use client";

import { Moon, Sun, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import type { MarketStatus, StreamHealth } from "@bharat-terminal/shared";
import { ConnectionBadge } from "./ConnectionBadge";

export function TerminalHeader({ connected, status, health, serverTime }: { connected: boolean; status: MarketStatus; health?: StreamHealth; serverTime?: string }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/70 bg-slate-50/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-black/90">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-500">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-black uppercase tracking-[0.18em]">{process.env.NEXT_PUBLIC_APP_NAME ?? "Bharat Market Terminal"}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Original NSE/BSE-ready terminal · Paper trading only · Server {serverTime ? new Date(serverTime).toLocaleTimeString("en-IN") : "syncing"}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ConnectionBadge connected={connected} status={status} health={health} />
          <button
            onClick={() => setDark((value) => !value)}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}
