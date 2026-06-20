import type { MarketIndex, MarketQuote } from "@bharat-terminal/shared";

const now = () => new Date().toISOString();

export const seedIndices: MarketIndex[] = [
  { exchange: "NSE", symbol: "NIFTY50", name: "NIFTY 50", ltp: 23800, prevClose: 23720, change: 80, changePct: 0.34, high: 23855, low: 23675, lastTradeTime: now(), direction: "flat" },
  { exchange: "NSE", symbol: "BANKNIFTY", name: "NIFTY BANK", ltp: 51240, prevClose: 51010, change: 230, changePct: 0.45, high: 51320, low: 50790, lastTradeTime: now(), direction: "flat" },
  { exchange: "NSE", symbol: "FINNIFTY", name: "NIFTY FIN SERVICE", ltp: 23125, prevClose: 23090, change: 35, changePct: 0.15, high: 23210, low: 22988, lastTradeTime: now(), direction: "flat" },
  { exchange: "NSE", symbol: "MIDCPNIFTY", name: "NIFTY MID SELECT", ltp: 11820, prevClose: 11870, change: -50, changePct: -0.42, high: 11910, low: 11795, lastTradeTime: now(), direction: "flat" },
  { exchange: "NSE", symbol: "NIFTYIT", name: "NIFTY IT", ltp: 35220, prevClose: 35040, change: 180, changePct: 0.51, high: 35330, low: 34910, lastTradeTime: now(), direction: "flat" },
  { exchange: "NSE", symbol: "NIFTYPHARMA", name: "NIFTY PHARMA", ltp: 18870, prevClose: 18955, change: -85, changePct: -0.45, high: 19010, low: 18830, lastTradeTime: now(), direction: "flat" },
  { exchange: "BSE", symbol: "SENSEX", name: "BSE SENSEX", ltp: 78650, prevClose: 78390, change: 260, changePct: 0.33, high: 78920, low: 78125, lastTradeTime: now(), direction: "flat" },
  { exchange: "BSE", symbol: "BSE100", name: "BSE 100", ltp: 24480, prevClose: 24425, change: 55, changePct: 0.23, high: 24520, low: 24370, lastTradeTime: now(), direction: "flat" },
  { exchange: "BSE", symbol: "BSE500", name: "BSE 500", ltp: 34210, prevClose: 34285, change: -75, changePct: -0.22, high: 34410, low: 34150, lastTradeTime: now(), direction: "flat" }
];

function quote(exchange: "NSE" | "BSE", symbol: string, name: string, sector: string, ltp: number, prevClose: number, volume: number): MarketQuote {
  const change = +(ltp - prevClose).toFixed(2);
  const changePct = +((change / prevClose) * 100).toFixed(2);
  const open = +(prevClose * (1 + (Math.random() - 0.5) / 100)).toFixed(2);
  const high = +Math.max(ltp, open, prevClose * 1.006).toFixed(2);
  const low = +Math.min(ltp, open, prevClose * 0.994).toFixed(2);
  return {
    exchange,
    symbol,
    name,
    segment: "EQUITY",
    sector,
    ltp,
    prevClose,
    open,
    high,
    low,
    change,
    changePct,
    volume,
    valueTraded: Math.round(volume * ltp),
    bid: +(ltp - 0.05).toFixed(2),
    ask: +(ltp + 0.05).toFixed(2),
    bidQty: Math.floor(100 + Math.random() * 1500),
    askQty: Math.floor(100 + Math.random() * 1500),
    lotSize: 1,
    tickSize: 0.05,
    lastTradeTime: now(),
    direction: "flat"
  };
}

export const seedQuotes: MarketQuote[] = [
  quote("NSE", "RELIANCE", "Reliance Industries", "Energy", 2890.35, 2875.1, 4489000),
  quote("NSE", "TCS", "Tata Consultancy Services", "IT", 3912.7, 3928.5, 1720000),
  quote("NSE", "INFY", "Infosys", "IT", 1488.25, 1479.9, 5210000),
  quote("NSE", "HDFCBANK", "HDFC Bank", "Banking", 1665.8, 1659.4, 7650000),
  quote("NSE", "ICICIBANK", "ICICI Bank", "Banking", 1138.45, 1129.8, 6980000),
  quote("NSE", "SBIN", "State Bank of India", "Banking", 825.15, 831.6, 10800000),
  quote("NSE", "LT", "Larsen & Toubro", "Capital Goods", 3588.4, 3562.2, 1390000),
  quote("NSE", "AXISBANK", "Axis Bank", "Banking", 1188.95, 1193.1, 4820000),
  quote("NSE", "ITC", "ITC", "FMCG", 436.35, 431.9, 11500000),
  quote("NSE", "MARUTI", "Maruti Suzuki India", "Auto", 12110.2, 12070.8, 382000),
  quote("NSE", "TATAMOTORS", "Tata Motors", "Auto", 962.75, 971.3, 8720000),
  quote("NSE", "HINDUNILVR", "Hindustan Unilever", "FMCG", 2426.0, 2432.4, 958000),
  quote("NSE", "BAJFINANCE", "Bajaj Finance", "Financial Services", 7095.3, 7068.0, 812000),
  quote("NSE", "SUNPHARMA", "Sun Pharmaceutical", "Pharma", 1514.75, 1522.2, 1820000),
  quote("NSE", "ADANIENT", "Adani Enterprises", "Conglomerate", 3188.5, 3162.75, 2240000),
  quote("NSE", "WIPRO", "Wipro", "IT", 478.9, 481.2, 5890000),
  quote("NSE", "ONGC", "Oil & Natural Gas Corp", "Energy", 268.35, 265.8, 13400000),
  quote("NSE", "BHARTIARTL", "Bharti Airtel", "Telecom", 1422.55, 1411.75, 2510000),
  quote("NSE", "KOTAKBANK", "Kotak Mahindra Bank", "Banking", 1748.2, 1756.7, 3210000),
  quote("NSE", "NTPC", "NTPC", "Power", 363.6, 361.0, 9260000),
  quote("NSE", "POWERGRID", "Power Grid Corp", "Power", 318.5, 320.2, 7120000),
  quote("NSE", "TECHM", "Tech Mahindra", "IT", 1324.4, 1318.0, 2180000),
  quote("NSE", "HCLTECH", "HCL Technologies", "IT", 1478.3, 1469.1, 1910000),
  quote("NSE", "ASIANPAINT", "Asian Paints", "Consumer", 2926.5, 2941.2, 612000),
  quote("NSE", "TITAN", "Titan Company", "Consumer", 3490.2, 3472.4, 854000),
  quote("NSE", "ULTRACEMCO", "UltraTech Cement", "Cement", 10344.0, 10280.8, 221000),
  quote("NSE", "M&M", "Mahindra & Mahindra", "Auto", 2868.8, 2845.6, 2870000),
  quote("NSE", "BAJAJFINSV", "Bajaj Finserv", "Financial Services", 1622.45, 1631.3, 1150000),
  quote("NSE", "JSWSTEEL", "JSW Steel", "Metals", 912.75, 909.4, 2760000),
  quote("NSE", "NESTLEIND", "Nestle India", "FMCG", 2495.25, 2508.7, 541000),
  quote("BSE", "500325", "Reliance Industries", "Energy", 2891.1, 2876.0, 810000),
  quote("BSE", "532540", "Tata Consultancy Services", "IT", 3910.4, 3926.0, 342000),
  quote("BSE", "500209", "Infosys", "IT", 1488.0, 1480.2, 760000),
  quote("BSE", "500180", "HDFC Bank", "Banking", 1664.6, 1658.75, 920000),
  quote("BSE", "532174", "ICICI Bank", "Banking", 1139.2, 1130.0, 1010000)
];
