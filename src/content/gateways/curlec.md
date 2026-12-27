---
name: Curlec (by Razorpay)
website: https://curlec.com
tagline: "Razorpay-backed gateway with a full payments suite"
logo: /logos/curlec.svg
fees:
  - source: "https://curlec.com/pricing/"
    checked: "2026-10-20"
    fpx: "1.5% / RM1.00"
    card: "2.40%"
    card_intl: "3.30%"
    ewallet: "1.50%"
    duitnowqr: "Contact sales"
    bnpl: "6.00%"
    setup: "RM0–RM999"
    monthly: "RM0"
settlement: "T+2"
min_txn: "—"
mcp: "official"
webhooks: true
plugins:
  - WooCommerce
  - Shopify
  - Magento
  - OpenCart
  - WHMCS
dev_docs: "https://curlec.com/docs/api/"
channels: [fpx, card, ewallet, bnpl]
features:
  no_code: true
  api: true
  recurring: true
skill: setup-curlec
popularity: 62
plans:
  - name: "Basic"
    eligibility: "Free setup"
    rows:
      - { label: "FPX", value: "1.50% or RM1.00, whichever is greater" }
      - { label: "Local cards", value: "2.40%" }
      - { label: "Foreign cards", value: "3.30%" }
      - { label: "E-wallets", value: "1.50%" }
      - { label: "DuitNow Pay (early access)", value: "1.20% or RM0.30, whichever is greater" }
      - { label: "Alipay+", value: "2.70%" }
      - { label: "UPI", value: "2.00%" }
      - { label: "BNPL", value: "6.00%" }
    source: "https://curlec.com/pricing/"
    checked: "2026-10-20"
  - name: "Premium"
    eligibility: "RM999 setup, optimised rates"
    rows:
      - { label: "FPX", value: "1.00% or RM1.00, whichever is greater" }
      - { label: "Local cards", value: "2.00%" }
      - { label: "Foreign cards", value: "3.10%" }
      - { label: "E-wallets", value: "1.30% (GrabPay 1.50%)" }
      - { label: "DuitNow Pay (early access)", value: "1.00% or RM0.30, whichever is greater" }
      - { label: "Alipay+", value: "2.50%" }
      - { label: "UPI", value: "1.80%" }
      - { label: "BNPL", value: "5.00%" }
    source: "https://curlec.com/pricing/"
    checked: "2026-10-20"
  - name: "Enterprise"
    eligibility: "Volume above RM1 million"
    rows:
      - { label: "All rates", value: "Personalised pricing, contact sales" }
    source: "https://curlec.com/pricing/"
    checked: "2026-10-20"
bnm:
  roles: [merchant-acquirer]
  entity: "Razorpay Curlec Sdn. Bhd."
  checked: "2026-10-21"
  evidence: "https://curlec.com"
notes: "Basic-plan rates shown: FPX 1.50% (or RM1, whichever greater), credit/debit card 2.40%, foreign card 3.30%, e-wallet 1.50%, BNPL 6.00%. Premium plan lowers card to 2.00% / FPX to 1.00%. A one-time setup fee applies; Enterprise (>RM1M/month) is personalised. Applicable taxes extra. Re-verified 2026-10-20: rates unchanged; the pricing table now also lists DuitNow Pay (PayNet account-to-account, early access for limited businesses; not DuitNow QR) at 1.20% or RM0.30 (Basic) / 1.00% or RM0.30 (Premium), Alipay+ 2.70% / 2.50%, UPI 2.00% / 1.80%, and Apple Pay at standard card pricing. Setup on the table is RM0 Basic / RM999 Premium, but the page FAQ still says RM99 for Basic (inconsistent on the official page). The tax line reads 18% GST, which looks like a template leftover from Razorpay India. DuitNow QR rate is not published."
---

Curlec is the Malaysian arm of **Razorpay**, offering a full payments suite:
hosted checkout, payment links, payment pages/buttons, subscriptions and a
developer-friendly API.

On the Basic plan: **FPX 1.50%** (or RM1, whichever is greater), credit/debit
cards **2.40%**, foreign cards **3.30%**, e-wallets **1.50%** and BNPL **6.00%**.
The Premium plan lowers card to 2.00% and FPX to 1.00%, and Enterprise (over
RM1M/month) is personalised. A one-time setup fee applies.

Because it inherits Razorpay's platform, recurring billing and no-code tools are
strong. Exact setup fee, settlement timing and DuitNow QR rate aren't published
on the pricing page, so confirm with Curlec sales.
