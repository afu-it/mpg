---
name: BetterPay
website: https://www.betterpay.me
tagline: "Instant-settlement Malaysian gateway with 150+ payment channels"
fees:
  - source: "https://www.betterpay.me/v2/pricing.html"
    checked: "2026-10-20"
    fpx: "RM1.00"
    card: "1.9%"
    card_intl: "4%"
    ewallet: "1.5%"
    duitnowqr: "1.2%"
    bnpl: "5% - 6.5%"
    setup: "RM0 (FPX) - RM500 (by plan)"
    monthly: "RM0"
settlement: "T+1 (FPX) / T+2; instant on Pro"
min_txn: "—"
channels: [fpx, card, ewallet, duitnowqr, bnpl]
methods:
  - Credit / debit card
  - Touch 'n Go eWallet
  - Boost
  - GrabPay
  - ShopeePay
  - WeChat Pay
  - Alipay
  - Apple Pay
  - Google Pay
  - e-Mandate direct debit
features:
  no_code: true
  api: true
  recurring: true
webhooks: true
plugins:
  - WooCommerce
  - OpenCart
  - PrestaShop
  - Magento
  - Ecwid
  - Shopify
  - EasyStore
dev_docs: "https://www.betterpay.me/docs/"
popularity: 35
plans:
  - name: "Starter"
    eligibility: "Free setup"
    rows:
      - { label: "FPX", value: "RM1.00 B2C / RM2.00 B2B" }
    settlement: "T+1"
    source: "https://www.betterpay.me/v2/pricing.html"
    checked: "2026-10-20"
  - name: "Lite"
    eligibility: "RM300 setup"
    rows:
      - { label: "FPX", value: "RM1.00 B2C / RM2.00 B2B" }
      - { label: "DuitNow QR", value: "1.20%" }
      - { label: "Local cards", value: "1.90% (T+2)" }
      - { label: "International cards", value: "4.00% (T+2)" }
      - { label: "E-wallets", value: "1.20% - 1.50%" }
    settlement: "T+1 (cards T+2)"
    source: "https://www.betterpay.me/v2/pricing.html"
    checked: "2026-10-20"
  - name: "Pro"
    eligibility: "RM500 setup"
    rows:
      - { label: "FPX", value: "RM1.00 B2C / RM2.00 B2B" }
      - { label: "DuitNow QR", value: "1.00%" }
      - { label: "Local cards", value: "1.90% (T+2)" }
      - { label: "International cards", value: "4.00% (T+2)" }
      - { label: "E-wallets", value: "1.20% - 2.70%" }
    settlement: "Instant bank-transfer settlement (cards T+2)"
    source: "https://www.betterpay.me/v2/pricing.html"
    checked: "2026-10-20"
notes: "Pay Direct Technology Sdn Bhd. Re-verified 2026-10-20, rates unchanged. Plans: Starter (RM0 setup, FPX-only, FPX B2C RM1.00 / B2B RM2.00), Lite (RM300 setup, FPX B2B RM2.00), Pro (RM500 setup, instant bank-transfer settlement, FPX B2B RM2.00, DuitNow QR 1.00%). Values shown are the published Lite-tier rates: FPX RM1.00 B2C, local cards 1.90%, international 4.00%, main e-wallets 1.50% (WeChat 1.20%, Alipay 2.70%), DuitNow QR 1.20%, BNPL Atome 5.50% / GrabPayLater 5.00%-6.50%. UnionPay and Diners Club 3.00%. Apple Pay / Google Pay 1.90% on Pro. Shopify adds a 0.50% surcharge. No monthly fee."
instant_settlement:
  detail: "Instant payout for online banking payments on the Pro plan (one-time setup fee). Cards still take two working days."
  detail_ms: "Duit masuk serta-merta untuk bayaran online banking pada pelan Pro (ada fee setup sekali). Kad masih dua hari bekerja."
  quote: "Pro One-Time Setup RM500.00 Bank Transfer Settlement Instant"
  source: https://www.betterpay.me/v2/pricing.html
  checked: "2026-10-21"
not_fees: ["RM9 billion processed a year"]
---

BetterPay (Pay Direct Technology Sdn Bhd) is a Malaysian gateway whose pitch is
**settlement speed**: FPX settles T+1 on the standard plans, and the Pro plan
advertises **instant bank-transfer settlement**, ahead of the industry's usual
T+1 to T+2. It claims over RM9 billion processed a year across 150+ payment
channels behind a single API.

The published rate card is genuinely complete: FPX at a flat **RM1.00** (B2C),
local cards **1.9%**, main Malaysian e-wallets **1.5%**, DuitNow QR from 1.0 to
1.2%, and BNPL via Atome and GrabPayLater. Entry plans differ by one-time setup
(RM0 FPX-only Starter up to RM500 Pro) with no monthly fee on any plan.

Beyond the API it covers payment links, e-invoicing with reminders, a virtual
terminal, recurring cards plus e-Mandate direct debit, and plugins for most
major carts (Shopify carries a 0.5% surcharge). Its API stack is shared with
QlicknPay, using Merchant ID + API key authentication and signed callbacks.
