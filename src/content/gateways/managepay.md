---
name: ManagePay (MPay)
website: https://www.mpay.my
tagline: "Malaysian e-payment gateway with POS and e-wallet"
logo: /logos/managepay.svg
fees:
  - source: "https://info.mpay.my/faq/"
    checked: "2026-07-17"
    fpx: "Contact sales"
    card: "2.5%–3.0%"
    ewallet: "Contact sales"
    duitnowqr: "Contact sales"
    setup: "RM399 (waived during promo)"
    monthly: "RM10–RM30"
settlement: "T+1"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet, duitnowqr]
features:
  no_code: false
  api: true
  recurring: false
popularity: 38
plans:
  - name: "MPay Mobile POS Lite"
    eligibility: "24-month minimum contract"
    rows:
      - { label: "Setup", value: "RM399 (waived during pre-launch)" }
      - { label: "Monthly fee", value: "RM10 (waived at RM3,000 volume)" }
      - { label: "MDR", value: "3.0%" }
    settlement: "T+1 with sponsor-bank account"
    source: "https://info.mpay.my/faq/"
    checked: "2026-07-17"
  - name: "MPay Mobile POS Pro"
    eligibility: "24-month minimum contract"
    rows:
      - { label: "Setup", value: "RM399 (waived during pre-launch)" }
      - { label: "Monthly fee", value: "RM30 (waived at RM10,000 volume)" }
      - { label: "MDR", value: "2.5%" }
    settlement: "T+1 with sponsor-bank account"
    source: "https://info.mpay.my/faq/"
    checked: "2026-07-17"
bnm:
  roles: [merchant-acquirer, emoney-issuer]
  entity: "ManagePay Services Sdn Bhd"
  checked: "2026-10-21"
  evidence: "https://www.bnm.gov.my/regulations/fsp-directory?p_p_id=com_liferay_asset_publisher_web_portlet_AssetPublisherPortlet_INSTANCE_jXC730NRlqU0&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&p_r_p_tag=merchant-acquirer-nonbank"
notes: "Official FAQ: MDR 3.0% (Lite) / 2.5% (Pro); one-time start-up RM399 (currently waived during pre-launch promo); RM10/mo Lite, RM30/mo Pro (waived above RM3k/RM10k monthly volume); T+1 settlement with a Sponsor Bank account. Minimum charge RM0.60 overrides MDR on transactions below RM30; RM1 bank-transfer fee, RM100 minimum transfer."
not_fees: ["8% SST"]
---

ManagePay Services Sdn Bhd (MPay) is a Malaysian digital financial services provider offering end-to-end e-payment solutions, including an online payment gateway, POS/QR acceptance, and its own MPay wallet. It serves individuals, SMEs, corporates, and government agencies, and accepts QR payments including MPay Balance, Boost, KA$H, and Touch 'n Go Wallet alongside credit and debit cards.

The only publicly published pricing is for the MPay ECPOS package: a one-time joining fee of RM399.00 (subject to 8% SST) and a monthly subscription of RM10.00, with optional card-reader add-ons. Card MDR, FPX, e-wallet, and DuitNow QR transaction rates are not disclosed publicly and are quoted on application.

MPay advertises low MDR, low monthly rental, and fast processing, with API/system integration for merchants. Recurring billing is not advertised as a standard self-serve feature. For full gateway rates, contact MPay sales.
