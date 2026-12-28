---
name: Share Commerce
website: https://share-commerce.com
tagline: "One-stop e-payment platform for merchants and financial institutions"
fees:
  - source: "https://share-commerce.com/"
    checked: "2026-10-20"
    fpx: "Contact sales"
    card: "Contact sales"
    card_intl: "Contact sales"
    ewallet: "Contact sales"
    duitnowqr: "Contact sales"
    bnpl: "Contact sales"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "Contact sales"
min_txn: "—"
channels: [fpx, card, ewallet, duitnowqr, bnpl]
methods:
  - Credit / debit card
  - Touch 'n Go eWallet
  - Boost
  - GrabPay
  - ShopeePay
  - Maybank QRPay
  - Alipay
  - WeChat Pay
features:
  no_code: true
  api: true
  recurring: true
webhooks: true
plugins:
  - WooCommerce
  - Magento
  - PrestaShop
  - OpenCart
  - EasyStore
dev_docs: "https://devdocs.share-commerce.com/"
popularity: 28
bnm:
  roles: [merchant-acquirer]
  entity: "Share Commerce Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://share-commerce.com"
notes: "Share Commerce Sdn Bhd (201901009558), listed on BNM's FSP Directory as a registered merchant acquirer (non-bank). Fully quote-based: no rates published anywhere, not even third-party figures. Also does white-label gateways, POS terminal management and NFC e-receipts for institutions; PCI-DSS and Malaysia Digital certified. Merchant Android app updated May 2026. BNPL: Atome shown on the homepage (the API appendix also lists a MyIOU code)."
---

Share Commerce is a KL payments firm serving two audiences at once: merchants
who need an online gateway, and financial institutions that want a
**white-label** payments stack, terminal management (TMS) or NFC e-receipts.
It appears on Bank Negara Malaysia's FSP Directory as a registered non-bank
merchant acquirer.

The merchant gateway covers the full Malaysian mix: FPX, cards (including
MyDebit), DuitNow, the major local e-wallets plus Alipay and WeChat Pay for
cross-border shoppers, and Atome BNPL at checkout. Integration is a hosted
redirect with signed callbacks, a dedicated Recurring API with tokenization
for subscriptions, and official plugins for WooCommerce, Magento, PrestaShop,
OpenCart and EasyStore.

Pricing is entirely quote-based: no rate card exists publicly, so every fee,
the setup cost and the settlement schedule come out of a sales conversation.
