# Market Data and Legal Notes

This project is designed to be an original trading-terminal platform, not a clone of any broker or exchange product.

## What you can do

- Build your own UI, portfolio tracker, watchlist, alert engine, charting, scanners, and paper-trading workflow.
- Use simulated data for development.
- Integrate live NSE/BSE data after you obtain a valid market-data subscription/license.
- Integrate broker order APIs only after completing regulatory, legal, and broker approval requirements.

## What you should not do

- Do not scrape NSE/BSE pages and redistribute prices to users.
- Do not expose vendor API keys in browser code.
- Do not market the product as a clone of a broker terminal.
- Do not redistribute real-time exchange data to clients unless your contract explicitly allows redistribution/display.
- Do not provide real order placement without compliance, broker agreements, risk controls, and user consent.

## Why this matters

Real-time exchange market data is usually controlled by exchange/data-vendor agreements. Your contract may limit:

- who can view live data,
- whether data can be displayed publicly,
- whether each user needs an entitlement,
- whether delayed data must be labelled as delayed,
- whether you can store/replay raw ticks,
- reporting/audit obligations,
- per-device/per-user charges.

## Recommended production route

1. Choose whether your product is for internal use, retail users, professional users, or enterprise clients.
2. Contact NSE Data & Analytics, BSE Data Services, or an authorised data vendor.
3. Ask for real-time Level 1/Level 2 feed, symbol master, index feed, corporate actions, holiday calendar, and redistribution terms.
4. Implement the vendor adapter server-side.
5. Add exchange entitlement checks per user/session.
6. Add audit logs for data access.
7. Label delayed/simulated data clearly.
8. Complete legal review before launch.

## Current starter behavior

- The app runs with a mock streaming provider.
- Prices move every few hundred milliseconds for UI development.
- Dummy portfolio is calculated from the current mock quote map.
- Paper orders are filled locally and do not touch any broker/exchange.
