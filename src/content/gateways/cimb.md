---
name: CIMB e-Commerce
website: https://www.cimb.com.my/en/business/business-solutions/solutions/merchant-solutions.html
tagline: "CIMB's bank-run gateway with published card rates"
category: bank
fees:
  - source: "https://www.cimb.com.my/en/business/business-solutions/solutions/merchant-solutions.html"
    checked: "2026-10-20"
    fpx: "Contact sales"
    card: "1.50%-1.80%"
    card_intl: "2.80%-3.00%"
    ewallet: "Contact sales"
    duitnowqr: "—"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "Next business day"
min_txn: "—"
channels: [fpx, card, ewallet]
methods:
  - Visa
  - Mastercard
  - E-wallets
  - FPX online banking
  - JomPAY
features:
  no_code: true
  api: true
  recurring: true
popularity: 52
plans:
  - name: "Basic Package (DuitNow QR)"
    eligibility: "QR-only acceptance"
    rows:
      - { label: "DuitNow QR (CASA / e-wallets)", value: "0% MDR" }
      - { label: "DuitNow QR (credit cards)", value: "0.35% (0% promotional rate)" }
    settlement: "Next business day (transactions before 8pm)"
    source: "https://www.cimb.com.my/en/business/business-solutions/solutions/merchant-solutions.html"
    checked: "2026-10-20"
  - name: "e-Commerce"
    eligibility: "Online merchants"
    rows:
      - { label: "Payment Link (Visa/MC)", value: "1.00% on-us / 1.10% off-us" }
      - { label: "Via CIMB e-Commerce Partners", value: "1.50% - 1.80% domestic / 2.80% - 3.00% international" }
      - { label: "Direct connect (cards, FPX, JomPAY)", value: "Case-by-case" }
    source: "https://www.cimb.com.my/en/business/business-solutions/solutions/merchant-solutions.html"
    checked: "2026-10-20"
bnm:
  roles: [bank]
  entity: "CIMB Bank Berhad"
  checked: "2026-10-21"
  evidence: "https://www.bnm.gov.my/regulations/fsp-directory?p_p_id=com_liferay_asset_publisher_web_portlet_AssetPublisherPortlet_INSTANCE_jXC730NRlqU0&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&p_r_p_tag=merchant-acquirer"
notes: "Bank-run online gateway under CIMB's Merchant Solutions, distinct from POS and DuitNow QR products. Three forms: Payment Link (no website, Mastercard/Visa 1.00% on-us / 1.10% off-us), CIMB e-Commerce Partners (hosted gateway, 1.50%-1.80% domestic / 2.80%-3.00% international cards), and Direct Connect to CIMB (direct integration accepting cards, FPX and JomPAY, priced case by case). 3D-Secure; supports recurring and instalment. Requires a CIMB business current account; settled next business day. Card rates are CIMB-published. Re-verified 2026-10-20, unchanged."
---

**CIMB e-Commerce** is CIMB's bank-operated online payment gateway, part of its
Merchant Solutions suite and distinct from its POS terminals. It lets merchants
accept **online cards, e-wallets, online banking, FPX and JomPAY** on their
website under a 3D-Secure protocol.

Unusually for a bank, CIMB publishes card rates: the hosted **e-Commerce Partners**
gateway is **1.50% to 1.80% on domestic cards** and **2.80% to 3.00%
international**, while a no-website **Payment Link** runs 1.00% on-us / 1.10%
off-us, and **Direct Connect** is priced case by case. It supports recurring and
instalment billing, requires a CIMB business current account, and settles the next
business day.
