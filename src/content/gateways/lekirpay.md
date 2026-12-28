---
name: LekirPay
website: https://lekirpay.com
dev_docs: https://app.lekirpay.com/doc/payment/normal
logo: /logos/lekirpay.png
tagline: "SME payment platform with FPX from RM0.80 per transaction"
fees:
  - source: "https://lekirpay.com"
    checked: "2026-07-17"
    fpx: "RM0.80 + RM0.10"
    card: "2.7%"
    ewallet: "—"
    duitnowqr: "—"
    setup: "RM0"
    monthly: "RM0"
settlement: "T+0 (FPX same-day; cards bi-weekly)"
min_txn: "—"
channels: [fpx, card]
features:
  no_code: true
  api: true
  recurring: true
plugins:
  - GiveWP
popularity: 30
plans:
  - name: "Start Up"
    eligibility: "Free plan, FPX only"
    rows:
      - { label: "FPX", value: "RM0.80 per transaction + RM0.10 settlement fee" }
    source: "https://lekirpay.com"
    checked: "2026-07-17"
  - name: "Enterprise"
    eligibility: "RM299 sign-up + RM199/year"
    rows:
      - { label: "FPX", value: "RM0.80 per transaction + RM0.10 settlement fee" }
      - { label: "Cards", value: "2.7%" }
    source: "https://lekirpay.com"
    checked: "2026-07-17"
notes: "Re-verified 2026-07-17: same-day FPX settlement (T+0) published; card acceptance (2.7%, bi-weekly settlement) requires the Enterprises plan (RM299 sign-up + RM199/yr). Cyberjaya company (1381659-X) styling itself a commoditised payment platform for SMEs. Published: FPX RM0.80 per transaction plus RM0.10 settlement fee (LekirPay does not say whether that is per sale or per payout, so we count it on every sale: RM0.90, among the cheapest published FPX rates), cards 2.7%; Start Up plan free, Enterprise RM299 sign-up + RM199/year. Payment forms and QR, recurring billing supported, DuitNow Online Banking marked coming soon. API docs and live merchant portal (app.lekirpay.com); GiveWP donation plugin on WordPress.org. Settlement timing not published."
instant_settlement:
  detail: "Same-day (T+0) payout advertised for FPX; cards settle every two weeks."
  detail_ms: "Duit masuk hari sama (T+0) diiklankan untuk FPX; kad setiap dua minggu."
  quote: "Same-Day Settlement (T+0) A business growth depends on their cashflow. We understood, hence we provide."
  source: https://lekirpay.com
  checked: "2026-10-21"
compared_with: [toyyibpay]
---

LekirPay sells itself as a commoditised payment platform: simple published
pricing, payment forms and QR out of the box, and recurring billing included.
FPX costs RM0.80 per transaction plus a RM0.10 settlement fee. LekirPay does
not say whether it charges that fee on each sale or on each payout, so we count
it on every sale: RM0.90 at most, still cheaper than toyyibPay's flat RM1.00.
Cards run at 2.7%.

The free Start Up plan covers standard use, while Enterprise (RM299 sign-up,
RM199 a year) targets higher-volume merchants. Developers get API
documentation and a live sandbox portal, and a GiveWP plugin serves the
donation/NGO niche. DuitNow Online Banking support is marked coming soon.
