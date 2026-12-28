---
name: Xendit
website: https://www.xendit.co/en/
tagline: "Multi-channel payments & payouts across Southeast Asia"
logo: /logos/xendit.svg
fees:
  - source: "https://www.xendit.co/en/pricing/"
    checked: "2026-10-20"
    fpx: "RM1.20 + RM0.90"
    card: "2% + RM0.90"
    card_intl: "3.8% + RM0.90"
    ewallet: "1.8% - 2.5% + RM0.90"
    duitnowqr: "Contact sales"
    bnpl: "2.5% - 8% + RM0.90"
    setup: "RM0"
    monthly: "RM0"
settlement: "Contact sales"
min_txn: "—"
channels: [fpx, card, ewallet, duitnowqr, bnpl]
features:
  no_code: true
  api: true
  recurring: true
skill: setup-xendit
mcp: "community"
webhooks: true
plugins:
  - WooCommerce
  - Shopify
  - Magento
  - OpenCart
dev_docs: https://docs.xendit.co/
popularity: 74
notes: "Payex is now part of Xendit Malaysia: payex.io shows \"Payex is now Xendit Malaysia.\" and sends new sign-ups to Xendit; existing Payex merchants still use the Payex portal (checked 2026-10-21). Re-verified 2026-10-20 on the official pricing page with the Malaysia filter (the en-my pricing URL now redirects to the global https://www.xendit.co/en/pricing/, in line with Payex being folded into Xendit Malaysia on the Xendit domain). Headline rates unchanged: FPX RM1.20 personal / RM2.00 corporate, domestic debit 1.90%, domestic credit 2.00%, international cards 3.80%, TNG 1.80% local (2.50% foreign), GrabPay 2.00%, ShopeePay 2.50%, WeChat Pay 2.50%, Alipay 2.50%, Alipay+ 3.00%, SPayLater 2.5%, Grab PayLater postpaid 6.00% / 4-month instalment 8.00%, each plus the MYR0.90 processing fee. DuitNow Pay (online banking) is now listed as a single MYR2.00 + MYR0.90 (was RM1.20/RM2.00 + RM0.90). Virtual accounts 0.50% (min MYR1.00) + MYR0.90. Payouts to banks/e-wallets 1.00% (min MYR1.50) + MYR0.90. Shopify partner fee 0.5% extra; chargeback USD25. DuitNow QR no longer appears in the Malaysia pricing list or in the docs channel index, so the Contact sales value is unconfirmed. Earlier (2026-07-17): FPX personal RM1.20 + RM0.90 Xendit fee (corporate RM2.00 + RM0.90); domestic debit 1.90% + RM0.90 vs credit 2.00% + RM0.90; DuitNow ONLINE BANKING newly published (RM1.20/RM2.00 + RM0.90) but DuitNow QR itself remains unpublished; Alipay+ 3.00% + RM0.90 sits above the recorded wallet range (cross-border). Repriced 2026: a flat MYR0.90 processing fee now stacks on every payment-method fee. FPX RM1.20 personal / RM2.00 corporate (+RM0.90). Cards: domestic credit 2.00%, debit 1.90%, international 3.80% (+RM0.90 each). E-wallets: TNG 1.80%, GrabPay 2.00%, ShopeePay 2.50%, Alipay+ up to 3.00% (+RM0.90). BNPL: SPayLater 2.5% to Grab PayLater 8.00% (+RM0.90). DuitNow QR offered, rate unpublished. No sign-up fee."
---

Xendit is a regional (SEA) payments platform with a single integration for
cards, FPX, virtual accounts, e-wallets, BNPL and payouts. It advertises **no
sign-up fee** and free payment links.

Malaysia rates (2026 pricing adds a flat **MYR0.90 processing fee** on top of
every payment-method fee): FPX **RM1.20** personal / RM2.00 corporate, local
credit card **2.00%** (debit 1.90%), foreign card **3.80%**, and e-wallets from
**1.80%** (TNG) to 2.50% (ShopeePay; Alipay+ up to 3%). DuitNow QR pricing is not
published.

For subscriptions it charges MYR1.50 per active subscription/month on top of the
card rate, and it has strong payout/disbursement tooling (bank and e-wallet payouts
1.00%, minimum MYR1.50, plus the MYR0.90 processing fee; batch payouts) plus xenPlatform for marketplaces. Good fit for scaling or
multi-country businesses.
