# Production Checklist

## Market data

- [ ] Written NSE/BSE/data-vendor contract
- [ ] Explicit display/redistribution permission
- [ ] User entitlement rules implemented
- [ ] Symbol master ingestion
- [ ] Exchange holiday and special-session calendar
- [ ] Delayed-data labelling if applicable
- [ ] Feed reconnect and sequence-gap handling
- [ ] Level 1/Level 2 feed mode selection
- [ ] Raw tick storage reviewed against license

## Product/security

- [ ] User authentication
- [ ] Role-based access control
- [ ] Tenant isolation if SaaS
- [ ] Rate limiting
- [ ] WebSocket auth token validation
- [ ] API key encryption
- [ ] Audit logs
- [ ] Security headers
- [ ] Penetration test
- [ ] Dependency audit
- [ ] Error monitoring
- [ ] Uptime monitoring

## Broker/order execution

- [ ] Keep paper trading separate from live orders
- [ ] Broker API agreement
- [ ] User consent and risk disclosures
- [ ] Order validation
- [ ] RMS/risk checks
- [ ] Position limits
- [ ] Kill switch
- [ ] Order and trade reconciliation
- [ ] Regulatory/legal review

## Infrastructure

- [ ] Private network path to market-data vendor if required
- [ ] Redis adapter for multiple WebSocket nodes
- [ ] Load balancer sticky sessions or pub/sub fanout
- [ ] Blue/green deployments
- [ ] Backups for user data
- [ ] Disaster recovery plan
- [ ] Centralized logs
- [ ] Alerting for feed disconnects and stale ticks

## Business/legal

- [ ] Original brand name/logo
- [ ] Terms of service
- [ ] Privacy policy
- [ ] Market-data disclaimers
- [ ] No investment-advice disclaimer
- [ ] Data-vendor attribution if required
- [ ] Customer billing and invoices
