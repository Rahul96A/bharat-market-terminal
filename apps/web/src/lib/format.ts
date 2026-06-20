export function formatCurrency(value: number, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    ...options
  }).format(value);
}

export function formatCompact(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 2
  }).format(value);
}

export function formatPct(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function priceClass(change: number) {
  if (change > 0) return "price-up";
  if (change < 0) return "price-down";
  return "price-flat";
}

export function directionBackground(direction: "up" | "down" | "flat" | undefined) {
  if (direction === "up") return "animate-pulseUp";
  if (direction === "down") return "animate-pulseDown";
  return "";
}
