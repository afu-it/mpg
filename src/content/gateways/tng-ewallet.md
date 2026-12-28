---
name: Touch 'n Go eWallet (TNG Digital)
website: https://www.tngdigital.com.my/business/merchant
dev_docs: https://miniprogram.tngdigital.com.my/docs/miniprogram_tngd/mpdev/rekqh-qm
tagline: "Merchant acceptance for the largest Malaysian e-wallet"
category: ewallet
fees:
  - source: "https://merchantsupport.tngdigital.com.my/hc/en-us/articles/15599821031321-How-much-is-the-MDR"
    checked: "2026-10-20"
    fpx: "—"
    card: "—"
    ewallet: "0.5%"
    duitnowqr: "Contact sales"
    setup: "RM0"
    monthly: "Contact sales"
settlement: "T+1"
min_txn: "—"
channels: [ewallet, duitnowqr]
methods:
  - Touch 'n Go eWallet
  - DuitNow QR
features:
  no_code: true
  api: true
  recurring: false
popularity: 70
bnm:
  roles: [merchant-acquirer, emoney-issuer]
  entity: "TNG Digital Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://www.tngdigital.com.my/"
notes: "Verified 2026-10-21 on https://www.tngdigital.com.my/business/merchant: \"Whether you're an SME, individual trader, or home-based seller, applying as a TNG eWallet merchant is simple, fast, and completely free. Complete your registration in just 30 minutes with no documents required, and get approved instantly.\" Re-verified 2026-07-17: the published 0.5% MDR applies to TNG eWallet STATIC QR for SME merchants; no DuitNow QR MDR is explicitly published, so that field is downgraded to Contact sales. TNG Digital Sdn Bhd (1256651-M), a Touch 'n Go and Ant Group joint venture; operator of Malaysia's largest e-wallet. Merchant acceptance for Touch 'n Go eWallet and DuitNow QR at a published 0.5% MDR, settling T+1. This entry is the wallet's own merchant-acceptance product, not a full card/FPX gateway; merchants typically also accept TNG via other gateways."
no_ssm:
  detail: "Individual traders and home sellers can register in about 30 minutes with no documents (QR payments)."
  detail_ms: "Peniaga individu dan penjual dari rumah boleh daftar dalam lebih kurang 30 minit tanpa dokumen (bayaran QR)."
  quote: "Whether you're an SME, individual trader, or home-based seller, applying as a TNG eWallet merchant is simple, fast, and completely free. Complete your registration in just 30 minutes with no documents required"
  source: https://www.tngdigital.com.my/business/merchant
  checked: "2026-10-21"
instant_settlement:
  detail: "Instant into a TNG Business Account; to a bank account it is same day or next day."
  detail_ms: "Serta-merta ke Akaun TNG Business; ke akaun bank, hari sama atau esok."
  quote: "bank settlements usually take longer, either same-day or next-day. ... You'll enjoy instant settlement"
  source: https://merchantsupport.tngdigital.com.my/hc/en-us/articles/47529166265113-Can-I-continue-to-use-my-bank-account-for-settlement-instead-of-using-the-Business-Account
  checked: "2026-10-21"
---

**Touch 'n Go eWallet** (operated by **TNG Digital Sdn Bhd**, a Touch 'n Go and
Ant Group joint venture) is Malaysia's largest e-wallet, and its merchant product
lets businesses accept Touch 'n Go eWallet and DuitNow QR payments directly.

The published merchant discount rate is **0.5%**, settling at **T+1**. This is the
wallet's own acceptance product rather than a full card or FPX gateway, so many
merchants accept Touch 'n Go through a broader gateway as well.
