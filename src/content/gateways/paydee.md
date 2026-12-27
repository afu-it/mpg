---
name: Paydee
website: https://paydee.co
tagline: "Card issuer and acquirer for Malaysian small businesses"
logo: /logos/paydee.svg
logo_round: true
fees:
  - source: "https://www.paydee.co/"
    checked: "2026-10-20"
    fpx: "Contact sales"
    card: "Contact sales"
    ewallet: "Contact sales"
    duitnowqr: "Contact sales"
    setup: "Contact sales"
    monthly: "Contact sales"
settlement: "Contact sales"
min_txn: "—"
category: gateway
channels: [fpx, card, ewallet]
features:
  no_code: false
  api: true
  recurring: true
webhooks: true
dev_docs: "https://developer.paydee.co/"
popularity: 34
bnm:
  roles: [merchant-acquirer]
  entity: "Paydee Sdn Bhd (formerly known as Synergy Cards Sdn Bhd)"
  checked: "2026-10-21"
  evidence: "https://paydee.co"
notes: "Indicative. No fees published; site cites only 'competitive processing rates'. Channels confirmed via developer docs (FPX, e-wallet, card)."
---

Paydee (Advance Synergy group) is one of only two independent non-bank card issuers and merchant acquirers in Malaysia licensed by Bank Negara Malaysia, and a principal licensee of Mastercard and Visa. It positions itself as an all-in-one tool for small businesses to both accept and make payments, supporting card processing, FPX and e-wallets via API.

No pricing is published anywhere on the site; it references only "competitive processing rates" and routes merchants to "Apply Now" or "Request a Demo." There is no published setup, monthly, per-transaction or minimum fee, and no stated settlement time.

Its developer documentation covers checkout, subscriptions and recurring payment flows (so recurring is supported via API), but there is no public no-code/payment-link product advertised. All commercial terms are indicative and must be confirmed with Paydee directly.
