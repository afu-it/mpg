---
name: Ezypay Malaysia
website: https://www.ezypay.com/my
tagline: "Subscription billing platform for recurring card payments"
fees:
  - source: "https://www.ezypay.com/pricing-plan"
    checked: "2026-10-21"
    fpx: "—"
    card: "Contact sales"
    card_intl: "Contact sales"
    ewallet: "—"
    duitnowqr: "—"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "T+3 holding, then weekly or monthly payout"
min_txn: "—"
category: gateway
channels: [card]
methods:
  - Visa
  - Mastercard
  - Apple Pay (beta)
  - Google Pay (beta)
features:
  no_code: false
  api: true
  recurring: true
webhooks: true
dev_docs: https://developer.ezypay.com/docs/supported-payment-methods
popularity: 10
notes: "Verified 2026-10-21 on https://www.ezypay.com/my, https://www.ezypay.com/pricing-plan and https://developer.ezypay.com/docs/supported-payment-methods. The pricing page publishes no rates (it ends in a contact form), so all fees are Contact sales. Ezypay's developer docs list Malaysia as: Bank Direct Debit \"No\", cards \"Visa, Mastercard\", Apple Pay and Google Pay \"currently under beta testing\", wallets \"No\". So although the Malaysia page says \"subscription & direct debit\", recurring collection in Malaysia runs on cards; FPX, DuitNow QR and e-wallets are not offered. Charges must be in MYR (no cross-border currency), and 3D Secure is not supported. Ezypay is sold mainly through software partners (gym and studio membership systems) or its API; it has a Kuala Lumpur office (Vista Tower, The Intermark). Settlement: 3 business day holding period (T+3), then settled weekly or monthly on a day the merchant picks (https://developer.ezypay.com/docs/settlement, checked 2026-10-21)."
---

Ezypay is an Australian-founded subscription billing platform (since 1996) with
a Kuala Lumpur office. It automates recurring and one-off payments for
membership businesses, mainly gyms, studios and other subscription services,
and is usually set up through partner software or its API.

In Malaysia, Ezypay's own developer docs list Visa and Mastercard cards (Apple
Pay and Google Pay in beta) and no bank direct debit, so it is a card-based
recurring billing option. FPX, DuitNow QR and e-wallets are not offered.

Ezypay does not publish its rates: the pricing page leads to a contact form, so
every fee here is Contact sales. It adds failed-payment retries, pre-debit
reminders, split payouts and reporting on top of the card collection.
