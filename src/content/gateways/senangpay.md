---
name: senangPay
website: https://senangpay.com
tagline: "SME gateway with recurring billing & tokenisation"
logo: /logos/senangpay.svg
logo_round: true
fees:
  - source: "https://senangpay.com/pricing/"
    checked: "2026-10-20"
    fpx: "1.5% / RM1.00"
    card: "2.5% / RM0.65"
    card_intl: "Contact sales"
    ewallet: "1.5% / RM0.65"
    duitnowqr: "Contact sales"
    bnpl: "2.0%–6.0%"
    setup: "Contact sales"
    monthly: "from RM199/year"
settlement: "Contact sales"
min_txn: "—"
channels: [fpx, card, ewallet, bnpl]
methods:
  - Credit / debit card
  - ShopeePay
  - Touch 'n Go eWallet
  - GrabPay
  - Boost
  - SPayLater
  - PayLater by Grab
  - Atome
features:
  no_code: true
  api: true
  recurring: true
skill: setup-senangpay
webhooks: true
plugins:
  - WooCommerce
  - OpenCart
  - PrestaShop
  - Shopify
dev_docs: "https://guide.senangpay.com/developer-tools"
popularity: 70
plans:
  - name: "Starter"
    eligibility: "RM199/year, instant approval"
    rows:
      - { label: "FPX", value: "RM1 or 1.5%, whichever is higher" }
      - { label: "E-wallet", value: "RM0.65 or 1.5%, whichever is higher" }
      - { label: "Cards", value: "Limited access" }
    source: "https://senangpay.com/pricing/"
    checked: "2026-10-20"
  - name: "Advance"
    eligibility: "RM349/year"
    rows:
      - { label: "FPX", value: "RM1 or 1.5%, whichever is higher" }
      - { label: "Local cards", value: "RM0.65 or 2.5%, whichever is higher" }
      - { label: "E-wallet", value: "RM0.65 or 1.5%, whichever is higher" }
      - { label: "0% IPP", value: "Available at extra cost" }
    source: "https://senangpay.com/pricing/"
    checked: "2026-10-20"
  - name: "Enterprise"
    eligibility: "Large enterprises, custom annual fee"
    rows:
      - { label: "Rates", value: "Lowest transaction rate, contact sales" }
    settlement: "Faster settlement"
    source: "https://senangpay.com/pricing/"
    checked: "2026-10-20"
bnm:
  roles: [merchant-acquirer, emoney-issuer]
  entity: "Simplepay Gateway Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://senangpay.com/privacy-policy/"
notes: "Official pricing: FPX RM1 or 1.5% whichever higher; local cards RM0.65 or 2.5%; e-wallets RM0.65 or 1.5%; BNPL SPayLater 2.0% / Atome 5.5% / PayLater by Grab 6.0%. Plans: Starter RM199/yr, Advance RM349/yr, Enterprise custom (promo prices run seasonally). Foreign-card rates and any setup fee are quoted per package; settlement timing not published (faster settlement is an Enterprise perk). Re-verified 2026-10-20: rates unchanged; the pricing page says JCB cards and Boost/ShopBack are not yet available on the new senangPay-DOKU platform (to be added later), and the Raya RAMADAN26 promo banner is still shown."
not_fees: ["RM100 minimum settlement"]
---

senangPay is an SME-focused gateway that combines hosted checkout, payment forms
and a developer API, with built-in **recurring billing and card tokenisation**,
useful if you need subscriptions or saved cards.

Transaction pricing is "percentage or flat, whichever is higher": FPX **1.5% or
RM1.00**, local cards **2.5% or RM0.65**, e-wallets **1.5% or RM0.65**. Foreign
card rates depend on your package. An annual subscription applies, starting from
around RM199/year.

It supports webstore plugins, social-seller payment forms, e-invoicing, mass
payment and split settlement. Note the minimum settlement amount is RM100, and
some advanced features carry add-on charges.

senangPay is now part of **DOKU**, a regional payments group, and operates as
**senangPay, A DOKU Company**. The brand, website and product are unchanged, with
the platform migrating to DOKU Global through 2026.
