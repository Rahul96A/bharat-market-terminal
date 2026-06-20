import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Panel({ title, action, className, children }: { title?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-xl border border-slate-300/60 bg-white/90 shadow-sm dark:border-slate-800 dark:bg-slate-950/80", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          {title ? <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300">{title}</h2> : <span />}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
