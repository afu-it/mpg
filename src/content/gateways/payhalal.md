---
name: PayHalal
website: https://payhalal.my
dev_docs: https://payhalal.my/home_v3/developers/
tagline: "World's first Shariah-compliant payment gateway"
logo: /logos/payhalal.svg
logo_round: true
fees:
  - source: "https://payhalal.my/home_v3/pricing/"
    checked: "2026-10-20"
    fpx: "2.00% or RM1.50 (Basic)"
    card: "3.00% credit / 2.60% debit (Basic)"
    card_intl: "5.00% + USD0.30 (Basic)"
    ewallet: "1.50%"
    duitnowqr: "1.50%"
    bnpl: "6.50%"
    setup: "Free (Basic); up to RM1,500 (higher tiers)"
    monthly: "Free (Basic); RM300–RM3,000/year (higher tiers)"
settlement: "Contact sales"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet, duitnowqr, bnpl]
features:
  no_code: true
  api: true
  recurring: true
popularity: 52
plans:
  - name: "Basic"
    eligibility: "First-time online sellers, free setup and annual fee"
    rows:
      - { label: "FPX", value: "2.00% or RM1.50 B2C / 2.50% or RM2.00 B2B" }
      - { label: "Cards", value: "3.00% credit / 2.60% debit / 5.00% + USD0.30 foreign" }
      - { label: "E-wallets", value: "1.50%" }
      - { label: "BNPL", value: "6.50%" }
    source: "https://payhalal.my/home_v3/pricing/"
    checked: "2026-10-20"
  - name: "Plus"
    eligibility: "RM350 setup + RM300/year"
    rows:
      - { label: "FPX", value: "1.80% or RM1.20 B2C / 2.00% or RM2.00 B2B" }
      - { label: "Cards", value: "2.80% credit / 1.80% debit / 4.20% + USD0.30 foreign" }
      - { label: "E-wallets", value: "1.50%" }
      - { label: "BNPL", value: "6.50%" }
    source: "https://payhalal.my/home_v3/pricing/"
    checked: "2026-10-20"
  - name: "Pro"
    eligibility: "RM1,000 setup + RM600/year"
    rows:
      - { label: "FPX", value: "1.60% or RM1.00 B2C / 1.60% or RM2.00 B2B" }
      - { label: "Cards", value: "2.60% credit / 1.80% debit / 3.60% + USD0.30 foreign" }
      - { label: "E-wallets", value: "1.50%" }
      - { label: "BNPL", value: "6.50%" }
    source: "https://payhalal.my/home_v3/pricing/"
    checked: "2026-10-20"
  - name: "Advanced"
    eligibility: "RM1,500 setup + RM3,000/year, high volume"
    rows:
      - { label: "FPX", value: "RM0.80 + 0.50% B2C / RM2.00 + 0.50% B2B" }
      - { label: "Cards", value: "Negotiated" }
      - { label: "E-wallets", value: "1.50%" }
      - { label: "BNPL", value: "6.50%" }
    source: "https://payhalal.my/home_v3/pricing/"
    checked: "2026-10-20"
bnm:
  roles: [merchant-acquirer]
  entity: "Souqa Fintech Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://payhalal.my"
notes: "FPX B2B published (Basic): 2.50% or RM2.00 (re-verified 2026-07-17). Rates shown are the official published Basic (free) tier; lower rates apply on paid tiers (Plus/Pro/Advanced). Settlement period not published; contact sales."
---

PayHalal is a Malaysian Shariah-compliant online payment gateway operated by Souqa Fintech, regulated by Bank Negara Malaysia, PCI-DSS compliant and supervised by Amanie Advisory for Shariah governance. Merchants can accept FPX, credit/debit cards, Shariah-screened e-wallets, DuitNow QR and Islamic BNPL via hosted checkout, payment links (Email/Social Pay), APIs/SDKs and CMS plugins.

It targets Muslim-market and halal-conscious businesses (e-commerce, SMEs, enterprises) that need every transaction free of riba, gharar and haram elements.

PayHalal is one of the few here with a fully published rate card. Figures shown are the free Basic tier (FPX from 2.00% or RM1.50, credit card 3.00%, debit 2.60%, foreign card 5.00% + USD0.30, e-wallet 1.50%, BNPL 6.50%, no setup or annual fee); paid tiers (Plus/Pro/Advanced) offer progressively lower rates with setup fees up to RM1,500 and annual fees of RM300–RM3,000. Settlement period is not published; contact sales.
