---
name: Atome
website: https://www.atome.my
dev_docs: https://doc.apaylater.com/v2/
tagline: "Buy now, pay later in 3 interest-free instalments"
logo: /logos/atome.svg
fees:
  - source: "https://help.atome.my/hc/en-gb/articles/4405623301145-How-much-will-it-cost-me-as-a-merchant"
    checked: "2026-10-20"
    fpx: "—"
    card: "—"
    ewallet: "—"
    duitnowqr: "—"
    bnpl: "Contact sales"
    setup: "RM0"
    monthly: "Contact sales"
settlement: "T+2–T+3 *"
min_txn: "—"
category: bnpl
channels: [bnpl]
features:
  no_code: true
  api: true
  recurring: false
popularity: 75
notes: "Re-checked 2026-10-20 (help article last edited 2025-05-16): Atome still says no setup fees and an MDR per transaction, quoted by its Business Development team, so bnpl is now Contact sales instead of the unofficial third-party range. The bnpl value is the merchant fee (MDR), not the shopper's instalment terms. Atome officially confirms RM0 setup fee and that a per-transaction MDR applies, but the MDR % is not published, so request a quote. A third-party indicatively estimates ~3.5%–4.5% (unofficial)."
---

Atome is one of Malaysia's largest Buy Now, Pay Later providers, letting shoppers split a purchase into 3 interest-free instalments at checkout (pay 1/3 upfront, the rest over the following 60 days), with longer Pay-in-6/9/12-month plans also offered.

For merchants, Atome charges a per-transaction Merchant Discount Rate (MDR) and explicitly does not charge setup fees. The exact MDR percentage, any monthly fee, and the settlement period are not published. Atome directs merchants to contact its Business Development team for a tailored quote, so the merchant fee here is shown as "Contact sales".

Integration is flexible: Atome supports no-code e-commerce plugins (e.g. Shopify and major payment gateways) as well as direct API integration. The only specific MDR figures circulating (roughly 3.5%–4.5%) come from a third-party comparison and should be treated as indicative only.
