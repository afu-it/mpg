---
name: Gkash
website: https://gkash.com
tagline: "BNM-licensed open payment platform for SMEs"
logo: /logos/gkash.svg
fees:
  - source: "https://gkash.com/faq_1/"
    checked: "2026-10-20"
    fpx: "From 1.00%"
    card: "From 1.80% (min RM0.60)"
    ewallet: "From 1.00%"
    duitnowqr: "Contact sales"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "T+2"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet, duitnowqr]
features:
  no_code: true
  api: true
  recurring: true
webhooks: true
plugins:
  - WooCommerce
  - OpenCart
dev_docs: "https://doc.gkash.my/"
popularity: 38
bnm:
  roles: [merchant-acquirer, emoney-issuer]
  entity: "Gkash Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://gkash.com/about-us/"
notes: "Indicative. Published MDR floors (card from 1.80%/min RM0.60; FPX & e-wallet from 1%); exact rates and setup/monthly fees vary by package, quoted on request. Settlement T+2 business days."
---

Gkash is a Bank Negara Malaysia-licensed e-money issuer and registered merchant acquirer (since 2017) offering an open payment platform for online and in-person collection. It supports online banking via FPX, card schemes (Visa, Mastercard, UnionPay), and a wide range of e-wallets (Touch 'n Go, Boost, GrabPay, Maybank QRPay, WeChat Pay, Alipay, ShopeePay, Gkash eWallet), plus Apple Pay and Samsung Pay for small transactions.

Gkash publishes MDR floors rather than a full rate card: a minimum of 1.80% (or RM0.60, whichever is higher) per successful card-scheme transaction, and a minimum of 1% per successful e-wallet or FPX transaction. Exact rates, setup fees, and any monthly charges depend on the subscribed package and are quoted on request. Settlement is Transaction Day + 2 business days, and may vary by package.

The platform offers API integration plus ready plugins for WooCommerce, OpenCart, and EasyStore, making it accessible to both developers and no-code merchants, and references subscription/recurring collection capability. Merchants should contact Gkash for a tailored quote.
