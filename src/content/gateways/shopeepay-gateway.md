---
name: ShopeePay (Direct)
website: https://product.shopeepay.com
logo: /logos/shopeepay-gateway.png
tagline: "Direct ShopeePay wallet acceptance with subscription APIs"
fees:
  - source: "https://product.shopeepay.com"
    checked: "2026-10-20"
    fpx: "—"
    card: "—"
    ewallet: "Contact sales"
    duitnowqr: "—"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "Contact sales"
min_txn: "—"
category: ewallet
channels: [ewallet]
features:
  no_code: true
  api: true
  recurring: true
dev_docs: https://product.shopeepay.com/integration/api/customer-presented-mode
popularity: 50
bnm:
  roles: [merchant-acquirer, emoney-issuer]
  entity: "ShopeePay Malaysia Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://shopeepay.com.my/terms-of-service"
notes: "Direct merchant integration for the ShopeePay wallet outside the Shopee marketplace, by ShopeePay Malaysia Sdn Bhd (BNM-registered merchant acquirer and e-money issuer). Products: Checkout with ShopeePay, Link & Pay, Subscription (recurring wallet charging), Auth & Capture, and QR (CPM/MPM) over REST APIs. Wallet-only (no FPX/cards), analogous to this directory's TNG eWallet entry. No pricing published. Fees for accepting ShopeePay VIA other gateways appear in those gateways' entries; this entry is the direct route. Re-verified 2026-10-20: the product site now also lists a hosted 'ShopeePay Payment Gateway' that connects a checkout page to multiple local payment methods through one integration; the methods and pricing are not published, so channels stay wallet-only here. Official Shopify and WooCommerce plugins are listed."
plugins:
  - Shopify
  - WooCommerce
---

Most merchants meet ShopeePay through an aggregator gateway, but ShopeePay
Malaysia also onboards merchants directly for wallet acceptance outside the
Shopee marketplace. The direct product line is genuinely developer-shaped:
hosted checkout, Link & Pay, recurring Subscription charging, Auth & Capture,
and both customer- and merchant-presented QR, all over documented REST APIs.

The trade-off mirrors the TNG eWallet entry in this directory: it is one
wallet, not a full gateway, and pricing is not published. Direct integration
makes sense at volume, when per-wallet rates negotiated with the source can
beat the aggregator's blended fee; smaller stores will usually accept
ShopeePay through whichever gateway they already use.
