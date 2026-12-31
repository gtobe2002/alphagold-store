# ALPHA GOLD — Public Storefront

Static product storefront (Arabic RTL) deployed at:

**https://gtobe2002.github.io/alphagold-store/**

Public repo: `gtobe2002/alphagold-store` (public — contains **no** kit source, only the storefront).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: hero, products, how-to-buy, FAQ, contact, checkout modal |
| `styles.css` | Dark/gold responsive design |
| `products.js` | Products, tiers, prices, wallet address, support handle |
| `app.js` | Renders product cards, checkout modal, copy-to-clipboard |

## Edit products / prices

All storefront data lives in `products.js` → `window.STORE`. Edit, commit, push — GitHub Pages redeploys automatically (~1 min).

## Before sharing

1. Set `supportTelegram` and `supportUrl` in `products.js` to the real Telegram support handle (currently `@YourSupportUsername`).
2. Optionally replace tier buttons with Gumroad/Payhip links by adding `url` per tier and using it in `app.js`.
3. Wallet is already set: `TFDFQGEGA9X4ta16zTnikWSfK6pKQZXFkm` (TRON TRC-20).

## Rules

- This repo is public: never put kit source, `.env`, private repo names, or no-sell projects here.
- Buyers only see the sales page and receive `dist/*.zip` after payment confirmation.
