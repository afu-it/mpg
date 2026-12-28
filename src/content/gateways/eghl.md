---
name: eGHL (ADAPTIS e-Commerce)
website: https://my.nttdatapay.com/en/payment-services/adaptis-e-commerce
tagline: "ASEAN payment gateway for cards, FPX, e-wallets and BNPL"
logo: /logos/eghl.svg
fees:
  - source: "https://my.nttdatapay.com/en/payment-services/adaptis-e-commerce"
    checked: "2026-10-20"
    fpx: "1.6%–2.4% *"
    card: "1.4%–2.4% *"
    card_intl: "3% *"
    ewallet: "1.2%–1.5% *"
    duitnowqr: "1.5% *"
    bnpl: "Contact sales"
    setup: "from RM499 *"
    monthly: "RM25/month *"
settlement: "Weekly (W+4 business days)"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet, duitnowqr, bnpl]
methods:
  - Credit / debit card
  - GrabPay
  - Touch 'n Go eWallet
  - Boost
  - MCash
  - ShopeePay
  - Maybank2u QR
  - DuitNow QR
  - Atome
  - Pay Later by Grab
features:
  no_code: true
  api: true
  recurring: true
webhooks: true
plugins:
  - WooCommerce
  - PrestaShop
  - Magento
  - OpenCart
  - Shopify
  - EasyStore
dev_docs: "https://bitbucket.org/eghl/merchantapi"
popularity: 82
bnm:
  roles: [merchant-acquirer]
  entity: "NTT DATA ePayments Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://web.archive.org/web/20260315082252/https://my.nttdatapay.com/company-name-change"
notes: "iPay88 and eGHL now operate under the NTT DATA brand ADAPTIS (NTT DATA Payment Services notice: 'The e-Commerce services you knew from iPay88 and eGHL are now part of ADAPTIS e-Commerce.', https://my.nttdatapay.com/company-name-change, archived copy of 2026-03-15; ipay88.com and eghl.my both redirect to the ADAPTIS e-Commerce page, checked 2026-10-21). Rebrand (checked 2026-10-20): eghl.my now 301-redirects to my.nttdatapay.com/en/payment-services/adaptis-e-commerce, so eGHL is now sold as ADAPTIS e-Commerce by NTT DATA Payment Services Malaysia (formerly GHL). The new page lists card, online banking, e-wallet, instalment (0% Easy Payment Plan) and BNPL acceptance, plus Direct Link checkout, email payment links and recurring payments, with a Contact us form only. No rate card and no settlement terms are published on the official site, so the weekly W+4 settlement can no longer be confirmed there. All fees shown (*) are third-party/indicative tiered ranges (Standard/Premium/Corporate), not official; confirm with NTT DATA Payment Services sales."
---

eGHL (GHL ePayments, now NTT DATA Payment Services) is an established, Bank Negara-regulated, PCI-DSS Level 1 online payment gateway operating across Malaysia and Southeast Asia. It lets businesses accept credit/debit cards, FPX online banking, e-wallets, QR and Buy Now Pay Later through a single integration with API/SDK, hosted pages, recurring billing and a real-time dashboard.

Since late 2026 the eghl.my domain redirects to NTT DATA Payment Services' **ADAPTIS e-Commerce** page, so new merchants sign up under the ADAPTIS name. It targets SMEs through to large enterprises that need a reliable, regionally capable gateway, with tiered plans scaling on transaction volume.

eGHL does not publish an official rate card. The fees shown here (marked *) are third-party/indicative and tiered across Standard/Premium/Corporate plans, so treat them as ranges. The weekly W+4 settlement cycle was published on the old eghl.my site but is not shown on the new ADAPTIS page; confirm current rates and settlement with NTT DATA Payment Services.
