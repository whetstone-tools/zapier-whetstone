# Whetstone Public Records — Zapier integration

A Zapier integration that wraps the four Whetstone actors on Apify so anyone can
add U.S. public-records lookups to a Zap. Each action runs the matching actor via
Apify's `run-sync-get-dataset-items` endpoint and returns the records.

Built with the [Zapier Platform CLI](https://docs.zapier.com/platform/build-cli/overview)
(`zapier-platform-core` v19).

## Actions (Zapier "searches")

| Action | Actor | Returns |
|---|---|---|
| Business Search (KYB) | `whetstonetools~secretary-of-state-business-search` | Official SoS registrations across 25 states |
| New Business Filings | `whetstonetools~new-business-filings-monitor` | Newly registered businesses (10 states) |
| Watchlist Screen | `whetstonetools~ofac-sanctions-screen` | Matches across 12 U.S. government watchlists |
| Federal Awards | `whetstonetools~federal-awards-lookup` | Federal contracts/grants/loans (USAspending) |

## Authentication

Custom auth: the user pastes their **own Apify API token**
(apify.com → Settings → API & Integrations). It's injected as
`Authorization: Bearer <token>` on every call. Runs bill to the user's Apify
account under pay-per-result pricing — so the user controls their own spend and
Whetstone earns the per-result fee. (Same model as the n8n node and MCP server.)

## Local development (no Zapier account needed)

```bash
npm install
npm test                       # offline structural tests
npx zapier validate            # schema validation (offline with --without-style)
# end-to-end against the real Apify API with a pasted token:
npx zapier invoke auth test
npx zapier invoke search business_search --inputData '{"companyName":"Stripe","states":["NY"]}'
```

## Going live (one-time, needs a Zapier account)

Everything above is local. Publishing needs a Zapier Developer account:

1. Log in at https://developer.zapier.com and create a deploy key at
   https://developer.zapier.com/partner-settings/deploy-keys
2. `export ZAPIER_DEPLOY_KEY=<key>`
3. `zapier register "Whetstone Public Records" --yes`  (creates the integration, writes `.zapierapprc`)
4. `zapier push --yes`  (uploads this version; now usable in that account's Zap editor — private)
5. Later, optional: `zapier promote 1.0.0` + submit through the Developer Platform
   UI for Zapier's public App Directory review.

## Note on timeouts

Apify's run-sync timeout is 300s, but a Zapier action step must finish in ~30s.
Single-state / modest-result queries return well inside that; broad all-state
queries can exceed it. Field help text steers users to scope tight (1-2 states).
A future version could switch to Apify's async run + dataset-fetch pattern.
