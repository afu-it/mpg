---
name: AsiaPay (PayDollar)
website: https://www.asiapay.com.my
tagline: "Enterprise gateway for cards, FPX, e-wallets, BNPL"
logo: /logos/asiapay.svg
fees:
  - source: "https://www.asiapay.com.my/"
    checked: "2026-10-20"
    fpx: "Contact sales"
    card: "Contact sales"
    card_intl: "Contact sales"
    ewallet: "Contact sales"
    duitnowqr: "Contact sales"
    bnpl: "Contact sales"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "T+1–T+2 *"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet, duitnowqr, bnpl]
features:
  no_code: false
  api: true
  recurring: true
webhooks: true
plugins:
  - WooCommerce
  - Magento
  - WHMCS
dev_docs: "https://developer.asiapay.com/"
popularity: 28
bnm:
  roles: [merchant-acquirer]
  entity: "AsiaPay (Malaysia) Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://www.asiapay.com.my/"
notes: "Indicative. Re-checked 2026-10-20: site still lists Visa, Mastercard, Amex, JCB, Alipay, UnionPay, Boost, GrabPay, DuitNow, FPX, ShopBack, TNG Wallet and TrueMoney, plus Atome, SPayLater and PayLater by Grab; no fees published. No public Malaysia rate card; pricing is setup + monthly + per-transaction, quoted on request."
---

AsiaPay's PayDollar is an enterprise-grade payment gateway operating across Asia, with a dedicated Malaysian entity. It supports a broad channel mix including Visa, Mastercard, American Express, JCB, UnionPay, FPX, DuitNow QR, and e-wallets (Boost, GrabPay, TNG Wallet, Alipay, TrueMoney), plus buy-now-pay-later options (Atome, SPayLater, PayLater by Grab).

No public rate card is published for Malaysia. AsiaPay's pricing model is structured as a setup fee plus monthly fee plus per-transaction fee (rate plus fixed component), quoted individually based on merchant volume and risk profile. Published rate cards exist for other markets but cannot be assumed to apply to Malaysia, so all figures above are "Contact sales".

The platform targets mid-to-large merchants and emphasizes fraud detection, tokenisation, and analytics, with API integration and support for recurring payments. Merchants should contact AsiaPay Malaysia directly for a quote.
